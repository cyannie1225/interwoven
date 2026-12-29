#!/usr/bin/env python3
"""
Interwoven — Qwen3-TTS (DashScope) Male & Female Voiceover Generator
Zero external dependencies (uses Python built-in urllib.request).

Voice Casting (Qwen3-TTS System Voices):
  Male NPCs:
    - Officer Lin (林警官)      -> Roy   (Taiwan/Minnan warm local male)
    - Attendant Chen (陳站務員)  -> Ethan (Warm, clear Mandarin male)
    - Dr./Pharm. Wu (吳醫師)    -> Kai   (Calm, steady male)
  Female NPCs:
    - Nurse Wang (王護理師)     -> Serena (Warm, gentle female)
    - Clerk A-Jie (阿傑店員) -> Ethan  (Friendly, warm male)
  Vocabulary Cards, Player Replies, Hotspots & Pocket Items (Dual Voices):
    - Female (_f.wav) -> Cherry
    - Male   (_m.wav) -> Ethan

Usage:
  export DASHSCOPE_API_KEY="sk-..."
  python3 scripts/generate_qwen_tts.py --region intl
  # (Use --region cn for mainland China DashScope keys, or --dry-run to preview)
"""

import argparse
import concurrent.futures
import json
import os
import re
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "assets" / "audio"
MANIFEST_PATH = ROOT / "js" / "data" / "audio_manifest.js"

ENDPOINTS = {
    "intl": "https://dashscope-intl.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation",
    "cn": "https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation",
}

CHARACTER_VOICES = {
    "police_officer": "Serena",
    "station_attendant": "Ethan",
    "nurse": "Serena",
    "doctor": "Kai",
    "store_clerk": "Ethan",
}

DUAL_FEMALE_VOICE = "Cherry"
DUAL_MALE_VOICE = "Ethan"


def collect_jobs():
    """Returns list of (clip_key, voice_name, chinese_text)."""
    jobs = []

    # Hub test greeting (Female + Male)
    greeting = "你好！歡迎來到台灣，我們一起練習中文吧。"
    jobs.append(("hub_test_greeting_f", DUAL_FEMALE_VOICE, greeting))
    jobs.append(("hub_test_greeting_m", DUAL_MALE_VOICE, greeting))

    # Vocabulary cards (Female + Male so learners can toggle!)
    vocab_src = (ROOT / "js" / "data" / "vocab.js").read_text(encoding="utf-8")
    for m in re.finditer(r'id:\s*"(v_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', vocab_src, re.S):
        cid, zh = m.group(1), m.group(2)
        jobs.append((f"{cid}_f", DUAL_FEMALE_VOICE, zh))
        jobs.append((f"{cid}_m", DUAL_MALE_VOICE, zh))

    scen_src = (ROOT / "js" / "data" / "scenarios.js").read_text(encoding="utf-8")

    # Hotspots & Pocket Items (Female + Male)
    for m in re.finditer(r'id:\s*"(hs_[a-z0-9_]+)".*?labelZh:\s*"([^"]+)"', scen_src, re.S):
        zh = m.group(2).replace("・", "，")
        jobs.append((f"{m.group(1)}_f", DUAL_FEMALE_VOICE, zh))
        jobs.append((f"{m.group(1)}_m", DUAL_MALE_VOICE, zh))

    for m in re.finditer(r'id:\s*"(item_[a-z0-9_]+)".*?zh:\s*"([^"]+)"', scen_src, re.S):
        zh = m.group(2)
        jobs.append((f"{m.group(1)}_f", DUAL_FEMALE_VOICE, zh))
        jobs.append((f"{m.group(1)}_m", DUAL_MALE_VOICE, zh))

    # Episodes -> map each NPC turn to its character's Qwen3-TTS voice, and choices to dual F/M
    ep_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:police_|train_|clinic_|store_))', scen_src)
    for ep_block in ep_blocks:
        char_m = re.search(r'characterId:\s*"([a-z_]+)"', ep_block)
        if not char_m:
            continue
        char_id = char_m.group(1)
        npc_voice = CHARACTER_VOICES.get(char_id, DUAL_FEMALE_VOICE)

        turn_blocks = re.split(r'(?=\{\s*\n\s*id:\s*"(?:pol|trn|med|str)\d+[a-z]?_t\d+")', ep_block)
        for tb in turn_blocks:
            tm = re.search(r'id:\s*"((?:pol|trn|med|str)\d+[a-z]?_t\d+)"', tb)
            if not tm:
                continue
            turn_id = tm.group(1)
            npc_m = re.search(r'npc:\s*\{\s*zh:\s*"([^"]+)"', tb, re.S)
            if npc_m:
                jobs.append((turn_id, npc_voice, npc_m.group(1)))

            choices_pos = tb.find("choices:")
            if choices_pos != -1:
                chunk = tb[choices_pos:]
                end_m = re.search(r'\n\s*\]\s*\n\s*\}', chunk)
                if end_m:
                    chunk = chunk[: end_m.start()]
                choice_zhs = re.findall(r'correct:\s*(?:true|false),\s*zh:\s*"([^"]+)"', chunk, re.S)
                for idx, czh in enumerate(choice_zhs):
                    spoken = czh.replace("5-2-8", "五二八")
                    jobs.append((f"{turn_id}_c{idx}_f", DUAL_FEMALE_VOICE, spoken))
                    jobs.append((f"{turn_id}_c{idx}_m", DUAL_MALE_VOICE, spoken))

    # Deduplicate by clip_key preserving order
    seen = set()
    unique = []
    for j in jobs:
        if j[0] not in seen:
            seen.add(j[0])
            unique.append(j)
    return unique


def synthesize_qwen(api_key, endpoint, model, clip_key, voice, text, out_path, overwrite=False):
    if out_path.exists() and not overwrite and out_path.stat().st_size > 2000:
        return clip_key, True, "cached"

    payload = json.dumps(
        {
            "model": model,
            "input": {
                "text": text,
                "voice": voice,
                "language_type": "Chinese",
            },
        },
        ensure_ascii=False,
    ).encode("utf-8")

    req = urllib.request.Request(
        endpoint,
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            audio_url = data.get("output", {}).get("audio", {}).get("url")
            if not audio_url:
                return clip_key, False, f"No audio url in response: {data}"
            with urllib.request.urlopen(audio_url, timeout=45) as aresp:
                wav_bytes = aresp.read()
            out_path.write_bytes(wav_bytes)
            return clip_key, True, f"{voice} ({len(wav_bytes)} B)"
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            if e.code in (429, 500, 502, 503) and attempt < 2:
                time.sleep(1.5 * (attempt + 1))
                continue
            return clip_key, False, f"HTTP {e.code}: {err_body[:160]}"
        except Exception as e:
            if attempt < 2:
                time.sleep(1.5 * (attempt + 1))
                continue
            return clip_key, False, str(e)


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
    parser = argparse.ArgumentParser(description="Generate Interwoven male & female voiceovers using Qwen3-TTS.")
    parser.add_argument("--region", choices=["intl", "cn"], default="intl", help="DashScope region endpoint (intl or cn)")
    parser.add_argument("--model", default="qwen3-tts-flash", help="Qwen TTS model (default: qwen3-tts-flash)")
    parser.add_argument("--workers", type=int, default=4, help="Parallel API requests (default: 4)")
    parser.add_argument("--overwrite", action="store_true", help="Re-generate clips even if already present")
    parser.add_argument("--dry-run", action="store_true", help="Print voice casting summary without calling API")
    args = parser.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = collect_jobs()

    by_voice = {}
    for _, voice, _ in jobs:
        by_voice[voice] = by_voice.get(voice, 0) + 1

    print(f"Total Interwoven voiceover clips: {len(jobs)}")
    for v, cnt in sorted(by_voice.items()):
        print(f"  - Qwen3-TTS voice '{v}': {cnt} clips")

    if args.dry_run:
        print("\nDry run complete. Set DASHSCOPE_API_KEY and re-run without --dry-run to generate audio.")
        return

    api_key = os.getenv("DASHSCOPE_API_KEY")
    if not api_key:
        raise SystemExit("Missing DASHSCOPE_API_KEY environment variable. Export your Alibaba Cloud DashScope key first.")

    endpoint = ENDPOINTS[args.region]
    ok_count = 0
    failures = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = [
            ex.submit(synthesize_qwen, api_key, endpoint, args.model, ck, v, txt, AUDIO_DIR / f"{ck}.wav", args.overwrite)
            for ck, v, txt in jobs
        ]
        for fut in concurrent.futures.as_completed(futs):
            ck, ok, msg = fut.result()
            if ok:
                ok_count += 1
            else:
                failures.append((ck, msg))
                print(f"  [FAIL] {ck}: {msg}")

    total_manifest = write_manifest("Qwen3-TTS (Male & Female)")
    print(f"\nGenerated {ok_count}/{len(jobs)} clips. Manifest updated with {total_manifest} WAV files.")
    if failures:
        print(f"Failed ({len(failures)}): see errors above.")


if __name__ == "__main__":
    main()
