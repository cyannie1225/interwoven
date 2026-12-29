#!/usr/bin/env python3
"""
Interwoven — Local Apple Silicon Qwen3-TTS (MLX) Male & Female Voiceover Generator
Runs 100% locally on Apple Silicon Macs (M1/M2/M3/M4) — NO API key, NO cloud account!

Model:
  mlx-community/Qwen3-TTS-12Hz-0.6B-CustomVoice-8bit  (fast, ~800 MB)
  (or --model mlx-community/Qwen3-TTS-12Hz-1.7B-CustomVoice-8bit for max expressiveness)

Local Qwen3-TTS CustomVoice Chinese Speakers:
  Male NPCs:
    - Officer Lin (林警官)      -> Dylan    (Clear, warm young male)
    - Attendant Chen (陳站務員)  -> Eric     (Lively, friendly male)
    - Dr. / Pharm. Wu (吳醫師)  -> Uncle_Fu (Low, mellow, reassuring male)
  Female NPCs:
    - Nurse Wang (王護理師)     -> Serena   (Warm, gentle female)
    - Clerk A-Jie (阿傑店員) -> Dylan    (Warm, friendly male)
  Vocabulary, Player Replies, Hotspots & Pocket Items (Dual Voices):
    - Female (_f.wav) -> Serena
    - Male   (_m.wav) -> Dylan
"""

import argparse
import json
import re
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "assets" / "audio"
MANIFEST_PATH = ROOT / "js" / "data" / "audio_manifest.js"

CHARACTER_VOICES = {
    "police_officer": ("Serena", "Speak warmly, clearly, and helpfully."),
    "station_attendant": ("Eric", "Speak clearly and politely like a helpful station attendant."),
    "nurse": ("Serena", "Speak gently, warmly, and reassuringly."),
    "doctor": ("Uncle_Fu", "Speak calmly, clearly, and kindly."),
    "store_clerk": ("Dylan", "Speak cheerfully, warmly, and clearly."),
}

DUAL_FEMALE = ("Serena", "Speak clearly at a natural learner-friendly pace.")
DUAL_MALE = ("Dylan", "Speak clearly at a natural learner-friendly pace.")


def collect_jobs():
    """Returns list of (clip_key, speaker, instruct, chinese_text)."""
    jobs = []

    greeting = "你好！歡迎來到台灣，我們一起練習中文吧。"
    jobs.append(("hub_test_greeting_f", DUAL_FEMALE[0], DUAL_FEMALE[1], greeting))
    jobs.append(("hub_test_greeting_m", DUAL_MALE[0], DUAL_MALE[1], greeting))

    vocab_src = (ROOT / "js" / "data" / "vocab.js").read_text(encoding="utf-8")
    for m in re.finditer(r'id:\s*"(v_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', vocab_src, re.S):
        cid, zh = m.group(1), m.group(2)
        jobs.append((f"{cid}_f", DUAL_FEMALE[0], DUAL_FEMALE[1], zh))
        jobs.append((f"{cid}_m", DUAL_MALE[0], DUAL_MALE[1], zh))

    scen_src = (ROOT / "js" / "data" / "scenarios.js").read_text(encoding="utf-8")

    for m in re.finditer(r'id:\s*"(hs_[a-z0-9_]+)".*?labelZh:\s*"([^"]+)"', scen_src, re.S):
        zh = m.group(2).replace("・", "，")
        jobs.append((f"{m.group(1)}_f", DUAL_FEMALE[0], DUAL_FEMALE[1], zh))
        jobs.append((f"{m.group(1)}_m", DUAL_MALE[0], DUAL_MALE[1], zh))

    for m in re.finditer(r'id:\s*"(item_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', scen_src, re.S):
        zh = m.group(2)
        jobs.append((f"{m.group(1)}_f", DUAL_FEMALE[0], DUAL_FEMALE[1], zh))
        jobs.append((f"{m.group(1)}_m", DUAL_MALE[0], DUAL_MALE[1], zh))

    ep_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:police_|train_|clinic_|store_))', scen_src)
    for ep_block in ep_blocks:
        char_m = re.search(r'characterId:\s*"([a-z_]+)"', ep_block)
        if not char_m:
            continue
        char_id = char_m.group(1)
        npc_speaker, npc_instruct = CHARACTER_VOICES.get(char_id, DUAL_FEMALE)

        turn_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:pol|trn|med|str)\d+[a-z]?_t\d+")', ep_block)
        for tb in turn_blocks:
            tm = re.search(r'id:\s*"((?:pol|trn|med|str)\d+[a-z]?_t\d+)"', tb)
            if not tm:
                continue
            turn_id = tm.group(1)
            npc_m = re.search(r'npc:\s*\{\s*zh:\s*"([^"]+)"', tb, re.S)
            if npc_m:
                jobs.append((turn_id, npc_speaker, npc_instruct, npc_m.group(1)))

            choices_pos = tb.find("choices:")
            if choices_pos != -1:
                chunk = tb[choices_pos:]
                end_m = re.search(r'\n\s*\]\s*\n\s*\}', chunk)
                if end_m:
                    chunk = chunk[: end_m.start()]
                choice_zhs = re.findall(r'correct:\s*(?:true|false),\s*zh:\s*"([^"]+)"', chunk, re.S)
                for idx, czh in enumerate(choice_zhs):
                    spoken = czh.replace("5-2-8", "五二八")
                    jobs.append((f"{turn_id}_c{idx}_f", DUAL_FEMALE[0], DUAL_FEMALE[1], spoken))
                    jobs.append((f"{turn_id}_c{idx}_m", DUAL_MALE[0], DUAL_MALE[1], spoken))

    seen = set()
    unique = []
    for j in jobs:
        if j[0] not in seen:
            seen.add(j[0])
            unique.append(j)
    # Order jobs so NPC character lines render first, then Vocab, then Choices/Hotspots/Items
    npc_jobs = [j for j in unique if re.match(r"^(pol|trn|med|str)\d+[a-z]?_t\d+$", j[0])]
    hub_jobs = [j for j in unique if j[0].startswith("hub_")]
    vocab_jobs = [j for j in unique if j[0].startswith("v_")]
    other_jobs = [j for j in unique if j not in npc_jobs and j not in hub_jobs and j not in vocab_jobs]
    return hub_jobs + npc_jobs + vocab_jobs + other_jobs


def save_pcm16_wav(path, audio_np, sample_rate):
    import numpy as np

    arr = np.asarray(audio_np, dtype=np.float32).squeeze()
    if arr.ndim > 1:
        arr = arr.mean(axis=-1)
    peak = float(np.max(np.abs(arr))) if arr.size else 0.0
    if peak > 0.01:
        arr = arr * (0.88 / peak)
    pcm16 = np.clip(arr * 32767.0, -32768, 32767).astype(np.int16)

    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(int(sample_rate))
        wf.writeframes(pcm16.tobytes())


def write_manifest(provider_label):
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
    parser = argparse.ArgumentParser(description="Run local Qwen3-TTS (MLX) on Apple Silicon to generate Male & Female audio.")
    parser.add_argument(
        "--model",
        default="mlx-community/Qwen3-TTS-12Hz-0.6B-CustomVoice-8bit",
        help="Hugging Face MLX Qwen3-TTS model ID",
    )
    parser.add_argument("--overwrite", action="store_true", help="Regenerate clips even if already present")
    parser.add_argument("--limit", type=int, default=0, help="Optional limit on number of clips (0 = all)")
    parser.add_argument("--dry-run", action="store_true", help="Show voice breakdown without loading model")
    args = parser.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = collect_jobs()
    if args.limit > 0:
        jobs = jobs[: args.limit]

    counts = {}
    for _, spk, _, _ in jobs:
        counts[spk] = counts.get(spk, 0) + 1
    print(f"Local Qwen3-TTS (MLX) model: {args.model}")
    print(f"Total clips to render: {len(jobs)}")
    for spk, c in sorted(counts.items()):
        print(f"  - {spk}: {c} clips")

    if args.dry_run:
        return

    import numpy as np
    from mlx_audio.tts.utils import load_model

    t0 = time.time()
    print("\nLoading local Qwen3-TTS model into Apple Silicon unified memory...")
    model = load_model(args.model)
    default_sr = getattr(model, "sample_rate", 24000)
    print(f"Model loaded in {time.time() - t0:.1f}s (sample_rate={default_sr} Hz)")

    ok_count = 0
    failed = []

    for i, (clip_key, speaker, instruct, text) in enumerate(jobs, 1):
        out_wav = AUDIO_DIR / f"{clip_key}.wav"
        if out_wav.exists() and not args.overwrite and out_wav.stat().st_size > 2000:
            ok_count += 1
            continue

        try:
            if hasattr(model, "generate_custom_voice"):
                res_list = list(
                    model.generate_custom_voice(
                        text=text,
                        speaker=speaker,
                        language="Chinese",
                        instruct=instruct,
                    )
                )
            else:
                res_list = list(
                    model.generate(
                        text=text,
                        voice=speaker,
                        lang_code="Chinese",
                        instruct=instruct,
                    )
                )

            if not res_list:
                raise RuntimeError("Empty audio output")

            chunks = [np.array(r.audio, dtype=np.float32).squeeze() for r in res_list]
            merged = np.concatenate(chunks) if len(chunks) > 1 else chunks[0]
            sr = getattr(res_list[0], "sample_rate", default_sr) or default_sr
            save_pcm16_wav(out_wav, merged, sr)
            ok_count += 1

            if i % 10 == 0 or i == len(jobs):
                elapsed = time.time() - t0
                print(f"  [{i}/{len(jobs)}] {clip_key} ({speaker}) — {elapsed:.0f}s elapsed", flush=True)
                write_manifest("Qwen3-TTS Local (Male & Female)")
        except Exception as e:
            failed.append((clip_key, str(e)))
            print(f"  [FAIL] {clip_key} ({speaker}): {e}", flush=True)

    total = write_manifest("Qwen3-TTS Local (Male & Female)")
    print(f"\nFinished! {ok_count}/{len(jobs)} clips ready. Manifest updated with {total} WAV files.")
    if failed:
        print(f"Failed ({len(failed)}):", failed[:5])


if __name__ == "__main__":
    main()
