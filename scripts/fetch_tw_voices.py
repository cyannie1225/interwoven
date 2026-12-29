#!/usr/bin/env python3
"""
Fetch clean CC0-1.0 Taiwanese Mandarin (zh-TW) male & female voice cloning
reference clips from OpenFormosa/common_voice_25_zh-TW on Hugging Face.

Saves selected 24 kHz mono PCM WAV clips + metadata to assets/voice_refs/.
"""

import io
import json
import subprocess
import sys
import urllib.parse
import urllib.request
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REFS_DIR = ROOT / "assets" / "voice_refs"
DATASET = "OpenFormosa/common_voice_25_zh-TW"


def fetch_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Interwoven-VoicePrep/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_bytes(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Interwoven-VoicePrep/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        return resp.read()


def convert_to_24k_wav(raw_bytes, src_ext, out_wav: Path):
    """Convert downloaded audio bytes to clean trimmed 24kHz mono PCM16 WAV using macOS afconvert."""
    import struct

    tmp_in = out_wav.with_suffix(src_ext)
    tmp_wav = out_wav.with_name(out_wav.stem + "_raw.wav")
    tmp_in.write_bytes(raw_bytes)
    try:
        subprocess.run(
            ["/usr/bin/afconvert", "-f", "WAVE", "-d", "LEI16@24000", "-c", "1", str(tmp_in), str(tmp_wav)],
            capture_output=True,
            check=True,
        )
        # Trim leading/trailing silence in pure Python while keeping 80ms cushion
        with wave.open(str(tmp_wav), "rb") as wf:
            sr = wf.getframerate()
            n = wf.getnframes()
            samples = struct.unpack(f"<{n}h", wf.readframes(n))
        peak = max((abs(s) for s in samples), default=0)
        if peak > 100:
            thresh = int(peak * 0.03)
            first = next((i for i, s in enumerate(samples) if abs(s) > thresh), 0)
            last = len(samples) - 1 - next((i for i, s in enumerate(reversed(samples)) if abs(s) > thresh), 0)
            pad = int(sr * 0.08)
            trimmed = samples[max(0, first - pad) : min(len(samples), last + pad)]
        else:
            trimmed = samples
        with wave.open(str(out_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(struct.pack(f"<{len(trimmed)}h", *trimmed))
    finally:
        tmp_in.unlink(missing_ok=True)
        tmp_wav.unlink(missing_ok=True)


def analyze_wav(wav_path: Path):
    """Return (duration_sec, rms_dbfs, peak, snr_proxy)."""
    import math
    import struct

    with wave.open(str(wav_path), "rb") as wf:
        sr = wf.getframerate()
        n = wf.getnframes()
        raw = wf.readframes(n)
    samples = struct.unpack(f"<{n}h", raw)
    if not samples:
        return 0.0, -100.0, 0.0, 0.0
    dur = n / sr
    peak = max(abs(s) for s in samples) / 32768.0
    rms = math.sqrt(sum(s * s for s in samples) / n) / 32768.0
    rms_db = 20 * math.log10(max(rms, 1e-7))

    # Frame energy ratio (90th pct / 10th pct) as quick cleanliness / SNR proxy
    frame = max(1, int(sr * 0.05))
    energies = []
    for i in range(0, n - frame, frame):
        seg = samples[i : i + frame]
        e = math.sqrt(sum(s * s for s in seg) / frame) / 32768.0
        energies.append(e)
    energies.sort()
    noise_floor = energies[max(0, int(len(energies) * 0.1))] if energies else 1e-6
    speech_lvl = energies[min(len(energies) - 1, int(len(energies) * 0.85))] if energies else 1e-6
    snr = 20 * math.log10(max(speech_lvl, 1e-6) / max(noise_floor, 1e-6))
    return dur, rms_db, peak, snr


def main():
    REFS_DIR.mkdir(parents=True, exist_ok=True)

    splits_info = fetch_json(
        f"https://datasets-server.huggingface.co/splits?dataset={urllib.parse.quote(DATASET)}"
    )
    print("Available splits:", [(s["config"], s["split"]) for s in splits_info.get("splits", [])])

    # Pick validated or train split
    target_cfg, target_split = None, None
    for pref in ("validated", "train", "test"):
        for s in splits_info.get("splits", []):
            if s["split"] == pref:
                target_cfg, target_split = s["config"], s["split"]
                break
        if target_split:
            break
    if not target_split:
        s = splits_info["splits"][0]
        target_cfg, target_split = s["config"], s["split"]

    print(f"Scanning {DATASET} ({target_cfg}/{target_split}) for clean male & female zh-TW clips...")

    candidates = {"female": [], "male": []}

    # Scan pages of 100 rows until we have plenty of clean female & male candidates
    for offset in range(0, 1200, 100):
        url = (
            f"https://datasets-server.huggingface.co/rows?"
            f"dataset={urllib.parse.quote(DATASET)}"
            f"&config={urllib.parse.quote(target_cfg)}"
            f"&split={urllib.parse.quote(target_split)}"
            f"&offset={offset}&length=100"
        )
        data = fetch_json(url)
        rows = data.get("rows", [])
        if not rows:
            break

        if offset == 0:
            print("Sample row keys:", list(rows[0]["row"].keys()))

        for item in rows:
            r = item["row"]
            gender_raw = str(r.get("gender") or "").lower().strip()
            if "female" in gender_raw:
                g = "female"
            elif "male" in gender_raw:
                g = "male"
            else:
                continue

            text = str(r.get("sentence") or "").strip()
            up = int(r.get("up_votes") or 0)
            down = int(r.get("down_votes") or 0)
            if down > 0 or up < 2:
                continue
            # Prefer crisp natural Taiwanese sentences of 12-35 chars (ideal 4-9s reference length)
            if not (12 <= len(text) <= 36):
                continue
            # Avoid sentences with English/digits/symbols
            if any(ch.isascii() and ch.isalnum() for ch in text):
                continue

            audio_field = r.get("audio")
            audio_url = None
            if isinstance(audio_field, list) and audio_field:
                audio_url = audio_field[0].get("src")
            elif isinstance(audio_field, dict):
                audio_url = audio_field.get("src")
            if not audio_url:
                continue

            candidates[g].append(
                {
                    "row_idx": item["row_idx"],
                    "gender": g,
                    "age": r.get("age", ""),
                    "accents": r.get("accents", ""),
                    "up_votes": up,
                    "sentence": text,
                    "audio_url": audio_url,
                }
            )

        print(f"  offset={offset}: female={len(candidates['female'])}, male={len(candidates['male'])}")
        if len(candidates["female"]) >= 8 and len(candidates["male"]) >= 8:
            break

    selected = {}
    for g in ("female", "male"):
        scored = []
        for idx, cand in enumerate(candidates[g][:10]):
            tmp_wav = REFS_DIR / f"cand_{g}_{idx}.wav"
            try:
                raw = download_bytes(cand["audio_url"])
                ext = ".wav" if ".wav" in cand["audio_url"].lower() else ".mp3"
                convert_to_24k_wav(raw, ext, tmp_wav)
                dur, rms_db, peak, snr = analyze_wav(tmp_wav)
                # Ideal cloning reference: 4.5–9.5 sec, clean SNR, not clipping, good loudness
                if 4.2 <= dur <= 10.5 and rms_db > -30.0 and peak < 0.99:
                    score = snr + (2.0 if 5.0 <= dur <= 8.5 else 0.0) + min(cand["up_votes"], 5)
                    scored.append((score, dur, rms_db, snr, cand, tmp_wav))
                    print(
                        f"  [{g} #{idx}] score={score:.1f} dur={dur:.1f}s rms={rms_db:.1f}dB snr={snr:.1f}dB | {cand['sentence']}"
                    )
                else:
                    tmp_wav.unlink(missing_ok=True)
            except Exception as e:
                print(f"  [{g} #{idx}] skipped: {e}")
                tmp_wav.unlink(missing_ok=True)

        if not scored:
            print(f"ERROR: No clean {g} candidates found!")
            continue

        scored.sort(key=lambda x: x[0], reverse=True)
        # Keep top 2 candidates for each gender so we can pick the clearest one
        best = scored[0]
        final_wav = REFS_DIR / f"tw_{g}.wav"
        best[5].replace(final_wav)
        # Clean up other temp files
        for item in scored[1:]:
            item[5].unlink(missing_ok=True)

        selected[g] = {
            "file": str(final_wav.relative_to(ROOT)),
            "sentence": best[4]["sentence"],
            "duration_sec": round(best[1], 2),
            "rms_db": round(best[2], 1),
            "snr_db": round(best[3], 1),
            "age": best[4]["age"],
            "accents": best[4]["accents"],
            "row_idx": best[4]["row_idx"],
            "dataset": DATASET,
            "license": "CC0-1.0",
        }
        print(f"\nSELECTED {g.upper()}: {final_wav.name} ({best[1]:.1f}s) -> {best[4]['sentence']}")

    meta_path = REFS_DIR / "refs_meta.json"
    meta_path.write_text(json.dumps(selected, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved metadata to {meta_path}")


if __name__ == "__main__":
    main()
