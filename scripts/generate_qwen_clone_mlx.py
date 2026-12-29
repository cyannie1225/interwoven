#!/usr/bin/env python3
"""
Interwoven — Local Apple Silicon Qwen3-TTS (MLX) Taiwanese Mandarin Voice Cloner
Clones clean CC0-1.0 Taiwanese Mandarin (zh-TW) male & female reference voices
from assets/voice_refs/ using Qwen3-TTS Base (ICL voice cloning) 100% locally.
"""

import argparse
import ctypes
import json
import re
import time
import wave
from pathlib import Path

_CF = None


def trad_to_simp(text: str) -> str:
    """Convert Traditional Chinese to Simplified ONLY for Qwen3-TTS tokenizer accuracy.
    All on-screen UI/dialogues stay 100% Traditional Chinese; cloned voice stays 100% Taiwanese (zh-TW)."""
    global _CF
    if _CF is None:
        _CF = ctypes.CDLL("/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation")
        _CF.CFStringCreateMutableCopy.restype = ctypes.c_void_p
        _CF.CFStringCreateMutableCopy.argtypes = [ctypes.c_void_p, ctypes.c_long, ctypes.c_void_p]
        _CF.CFStringCreateWithCString.restype = ctypes.c_void_p
        _CF.CFStringCreateWithCString.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_uint32]
        _CF.CFStringTransform.restype = ctypes.c_bool
        _CF.CFStringTransform.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_bool]
        _CF.CFStringGetCString.restype = ctypes.c_bool
        _CF.CFStringGetCString.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_long, ctypes.c_uint32]
        _CF.CFRelease.argtypes = [ctypes.c_void_p]

    src = _CF.CFStringCreateWithCString(None, text.encode("utf-8"), 0x08000100)
    mut = _CF.CFStringCreateMutableCopy(None, 0, src)
    tr = _CF.CFStringCreateWithCString(None, b"Traditional-Simplified", 0x08000100)
    _CF.CFStringTransform(mut, None, tr, False)
    buf = ctypes.create_string_buffer(len(text.encode("utf-8")) * 2 + 32)
    _CF.CFStringGetCString(mut, buf, len(buf), 0x08000100)
    _CF.CFRelease(src)
    _CF.CFRelease(mut)
    _CF.CFRelease(tr)
    return buf.value.decode("utf-8")

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "assets" / "audio"
REFS_DIR = ROOT / "assets" / "voice_refs"
MANIFEST_PATH = ROOT / "js" / "data" / "audio_manifest.js"

CHARACTER_GENDER = {
    "police_officer": "female",
    "station_attendant": "male",
    "nurse": "female",
    "doctor": "male",
    "store_clerk": "male",
}


def normalize_for_taiwan_tts(text: str) -> str:
    """Normalize digits and punctuation into natural spoken Taiwan Mandarin."""
    s = text.strip()
    replacements = [
        ("1955", "一九五五"),
        ("110", "一一零"),
        ("119", "一一九"),
        ("38.2", "三十八點二"),
        ("38", "三十八"),
        ("028", "零二八"),
        ("5-2-8", "五二八"),
        ("528", "五二八"),
        ("24 小時", "二十四小時"),
        ("24小時", "二十四小時"),
        ("12 號", "十二號"),
        ("12號", "十二號"),
        ("・", "，"),
        ("·", "，"),
    ]
    for old, new in replacements:
        s = s.replace(old, new)
    # Collapse extra spaces around Chinese punctuation
    s = re.sub(r"\s+", "", s)
    # Feed Simplified glyphs to Qwen3-TTS text encoder for crisp pronunciation (zero slurring)
    # while preserving Taiwanese vocabulary & Taiwanese zh-TW cloned voice acoustics
    simp = trad_to_simp(s)
    # Fix Taiwan-specific variant glyphs that CoreFoundation leaves in Traditional form
    for old, new in (("谘", "咨"), ("帐", "账"), ("喔", "哦"), ("掰掰", "拜拜")):
        simp = simp.replace(old, new)
    return simp


def collect_jobs():
    """Returns list of (clip_key, gender, spoken_text)."""
    jobs = []

    greeting = "你好！歡迎來到台中潭子，我們一起練習中文吧。"
    jobs.append(("hub_test_greeting_f", "female", greeting))
    jobs.append(("hub_test_greeting_m", "male", greeting))

    vocab_src = (ROOT / "js" / "data" / "vocab.js").read_text(encoding="utf-8")
    for m in re.finditer(r'id:\s*"(v_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', vocab_src, re.S):
        cid, zh = m.group(1), m.group(2)
        spoken = normalize_for_taiwan_tts(zh)
        jobs.append((f"{cid}_f", "female", spoken))
        jobs.append((f"{cid}_m", "male", spoken))

    scen_src = (ROOT / "js" / "data" / "scenarios.js").read_text(encoding="utf-8")

    for m in re.finditer(r'id:\s*"(hs_[a-z0-9_]+)".*?labelZh:\s*"([^"]+)"', scen_src, re.S):
        spoken = normalize_for_taiwan_tts(m.group(2))
        jobs.append((f"{m.group(1)}_f", "female", spoken))
        jobs.append((f"{m.group(1)}_m", "male", spoken))

    for m in re.finditer(r'id:\s*"(item_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', scen_src, re.S):
        spoken = normalize_for_taiwan_tts(m.group(2))
        jobs.append((f"{m.group(1)}_f", "female", spoken))
        jobs.append((f"{m.group(1)}_m", "male", spoken))

    ep_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:police_|train_|clinic_|store_))', scen_src)
    for ep_block in ep_blocks:
        char_m = re.search(r'characterId:\s*"([a-z_]+)"', ep_block)
        if not char_m:
            continue
        char_id = char_m.group(1)
        npc_gender = CHARACTER_GENDER.get(char_id, "male")

        turn_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:pol|trn|med|str)\d+[a-z]?_t\d+")', ep_block)
        for tb in turn_blocks:
            tm = re.search(r'id:\s*"((?:pol|trn|med|str)\d+[a-z]?_t\d+)"', tb)
            if not tm:
                continue
            turn_id = tm.group(1)
            npc_m = re.search(r'npc:\s*\{\s*zh:\s*"([^"]+)"', tb, re.S)
            if npc_m:
                jobs.append((turn_id, npc_gender, normalize_for_taiwan_tts(npc_m.group(1))))

            choices_pos = tb.find("choices:")
            if choices_pos != -1:
                chunk = tb[choices_pos:]
                end_m = re.search(r'\n\s*\]\s*\n\s*\}', chunk)
                if end_m:
                    chunk = chunk[: end_m.start()]
                choice_zhs = re.findall(r'correct:\s*(?:true|false),\s*zh:\s*"([^"]+)"', chunk, re.S)
                for idx, czh in enumerate(choice_zhs):
                    spoken = normalize_for_taiwan_tts(czh)
                    jobs.append((f"{turn_id}_c{idx}_f", "female", spoken))
                    jobs.append((f"{turn_id}_c{idx}_m", "male", spoken))

    seen = set()
    unique = []
    for j in jobs:
        if j[0] not in seen:
            seen.add(j[0])
            unique.append(j)

    # Group by gender so Qwen3-TTS ICL cache stays hot!
    hub_jobs = [j for j in unique if j[0].startswith("hub_")]
    npc_jobs = [j for j in unique if re.match(r"^(pol|trn|med|str)\d+[a-z]?_t\d+$", j[0])]
    rest_jobs = [j for j in unique if j not in hub_jobs and j not in npc_jobs]
    ordered = hub_jobs + sorted(npc_jobs, key=lambda x: x[1]) + sorted(rest_jobs, key=lambda x: x[1])
    return ordered


def clean_and_save_wav(path: Path, audio_np, sample_rate: int):
    import numpy as np

    arr = np.asarray(audio_np, dtype=np.float32).squeeze()
    if arr.ndim > 1:
        arr = arr.mean(axis=-1)
    if arr.size == 0:
        raise RuntimeError("Empty audio array")

    # Trim leading/trailing silence gently while keeping 70ms natural cushion
    peak = float(np.max(np.abs(arr)))
    if peak < 1e-4:
        raise RuntimeError("Near-silent audio")

    thresh = peak * 0.025
    active = np.where(np.abs(arr) > thresh)[0]
    if active.size > 0:
        pad = int(sample_rate * 0.07)
        start = max(0, int(active[0]) - pad)
        end = min(arr.size, int(active[-1]) + pad)
        arr = arr[start:end]

    # Gentle 12ms fade-in/fade-out to prevent any click/pop
    fade = min(int(sample_rate * 0.012), arr.size // 4)
    if fade > 1:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        arr[:fade] *= ramp
        arr[-fade:] *= ramp[::-1]

    # Normalize loudness cleanly
    peak = float(np.max(np.abs(arr)))
    if peak > 0.01:
        arr = arr * (0.86 / peak)

    pcm16 = np.clip(arr * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(int(sample_rate))
        wf.writeframes(pcm16.tobytes())

    return arr.size / float(sample_rate)


def write_manifest(provider_label: str):
    manifest = {}
    for wav in sorted(AUDIO_DIR.glob("*.wav")):
        if wav.stat().st_size > 1000:
            manifest[wav.stem] = wav.name

    js = (
        f"/* Auto-generated voiceover manifest ({provider_label}) */\n"
        "window.Interwoven = window.Interwoven || {};\n"
        f'window.Interwoven.AUDIO_PROVIDER = "{provider_label}";\n'
        "window.Interwoven.CUSTOM_AUDIO_FILES = "
        + json.dumps(manifest, indent=2, ensure_ascii=False)
        + ";\n"
    )
    MANIFEST_PATH.write_text(js, encoding="utf-8")
    return len(manifest)


def main():
    parser = argparse.ArgumentParser(description="Clone Taiwanese Mandarin voices locally via Qwen3-TTS Base (MLX).")
    parser.add_argument(
        "--model",
        default="mlx-community/Qwen3-TTS-12Hz-0.6B-Base-8bit",
        help="Hugging Face MLX Qwen3-TTS Base model ID",
    )
    parser.add_argument("--overwrite", action="store_true", help="Regenerate clips even if already present")
    parser.add_argument("--limit", type=int, default=0, help="Optional max clips to generate (0 = all)")
    parser.add_argument("--npc-prefix", default="", help="Only regenerate NPC turn clips starting with this prefix (e.g. pol)")
    parser.add_argument("--keys", default="", help="Comma-separated clip keys to regenerate")
    parser.add_argument("--dry-run", action="store_true", help="Show job breakdown only")
    args = parser.parse_args()

    meta_path = REFS_DIR / "refs_meta.json"
    if not meta_path.exists():
        raise SystemExit(f"Missing {meta_path}. Run scripts/fetch_tw_voices.py first!")
    refs = json.loads(meta_path.read_text(encoding="utf-8"))

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = collect_jobs()
    if args.keys:
        wanted = {k.strip() for k in args.keys.split(",") if k.strip()}
        jobs = [j for j in jobs if j[0] in wanted]
    elif args.npc_prefix:
        jobs = [j for j in jobs if re.match(rf"^{re.escape(args.npc_prefix)}\d+[a-z]?_t\d+$", j[0])]
    if args.limit > 0:
        jobs = jobs[: args.limit]

    f_cnt = sum(1 for _, g, _ in jobs if g == "female")
    m_cnt = sum(1 for _, g, _ in jobs if g == "male")
    print(f"Qwen3-TTS Taiwanese Voice Cloner (MLX): {args.model}")
    print(f"  Female ref: {refs['female']['file']} ({refs['female']['duration_sec']}s) — {refs['female']['sentence']}")
    print(f"  Male ref:   {refs['male']['file']} ({refs['male']['duration_sec']}s) — {refs['male']['sentence']}")
    print(f"Total clips: {len(jobs)} (female={f_cnt}, male={m_cnt})")

    if args.dry_run:
        return

    import numpy as np
    from mlx_audio.tts.utils import load_model
    from mlx_audio.utils import load_audio

    t0 = time.time()
    print("\nLoading local Qwen3-TTS Base model into Apple Silicon unified memory...", flush=True)
    model = load_model(args.model)
    default_sr = getattr(model, "sample_rate", 24000)
    print(f"Model loaded in {time.time() - t0:.1f}s (sample_rate={default_sr} Hz)", flush=True)

    # Pre-load reference audio tensors once at 24kHz
    ref_audio_tensors = {}
    ref_texts = {}
    for g in ("female", "male"):
        ref_path = str(ROOT / refs[g]["file"])
        ref_audio_tensors[g] = load_audio(ref_path, sample_rate=default_sr)
        ref_texts[g] = trad_to_simp(refs[g]["sentence"])

    ok_count = 0
    failed = []
    # Track which clips were generated in this run using a marker file when not overwriting
    for i, (clip_key, gender, text) in enumerate(jobs, 1):
        out_wav = AUDIO_DIR / f"{clip_key}.wav"
        if out_wav.exists() and not args.overwrite and out_wav.stat().st_size > 2000:
            ok_count += 1
            continue

        # Reasonable max duration cap based on Chinese character count (~0.35s/char + margin)
        n_chars = max(1, len(re.sub(r"[，。！？、；：「」『』（）\s]", "", text)))
        max_dur_sec = max(2.8, n_chars * 0.42 + 1.8)
        # Qwen3-TTS runs at 12.5 Hz codec tokens -> ~13 tokens/sec
        max_tok = min(420, max(55, int((max_dur_sec + 1.0) * 14)))

        best_audio = None
        best_sr = default_sr
        last_err = None

        for attempt, temp in enumerate((0.55, 0.42, 0.35), 1):
            try:
                res_list = list(
                    model.generate(
                        text=text,
                        ref_audio=ref_audio_tensors[gender],
                        ref_text=ref_texts[gender],
                        lang_code="chinese",
                        temperature=temp,
                        top_p=0.9,
                        repetition_penalty=1.08,
                        max_tokens=max_tok,
                    )
                )
                if not res_list:
                    raise RuntimeError("Empty output")
                chunks = [np.array(r.audio, dtype=np.float32).squeeze() for r in res_list]
                merged = np.concatenate(chunks) if len(chunks) > 1 else chunks[0]
                sr = getattr(res_list[0], "sample_rate", default_sr) or default_sr
                dur = merged.size / float(sr)

                # Reject obviously cut-off or rambling clips and retry
                min_dur = max(0.32, n_chars * 0.11)
                if min_dur <= dur <= max_dur_sec:
                    best_audio = merged
                    best_sr = sr
                    break
                else:
                    best_audio = merged
                    best_sr = sr
                    if attempt < 3:
                        continue
            except Exception as e:
                last_err = str(e)

        if best_audio is not None:
            try:
                dur = clean_and_save_wav(out_wav, best_audio, best_sr)
                ok_count += 1
                if i % 10 == 0 or i <= 5 or i == len(jobs):
                    elapsed = time.time() - t0
                    print(
                        f"  [{i}/{len(jobs)}] {clip_key} ({gender}, {dur:.2f}s) — {elapsed:.0f}s elapsed",
                        flush=True,
                    )
                    write_manifest("Qwen3-TTS Taiwanese Voice Clone (CC0 zh-TW)")
            except Exception as e:
                failed.append((clip_key, str(e)))
                print(f"  [FAIL] {clip_key}: {e}", flush=True)
        else:
            failed.append((clip_key, last_err or "Unknown error"))
            print(f"  [FAIL] {clip_key}: {last_err}", flush=True)

    total = write_manifest("Qwen3-TTS Taiwanese Voice Clone (CC0 zh-TW)")
    print(f"\nFinished! {ok_count}/{len(jobs)} Taiwanese cloned clips ready. Manifest has {total} WAV files.")
    if failed:
        print(f"Failed ({len(failed)}):", failed[:10])


if __name__ == "__main__":
    main()
