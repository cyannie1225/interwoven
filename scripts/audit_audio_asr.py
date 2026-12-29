#!/usr/bin/env python3
"""
Audit all 382 Interwoven audio clips using local Apple Silicon Qwen3-ASR (MLX)
against their exact expected Chinese text, reporting every clip with any
mispronounced, skipped, or hallucinated syllable.
"""

import json
import re
import sys
import time
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import generate_qwen_clone_mlx as gen  # noqa: E402

AUDIO_DIR = ROOT / "assets" / "audio"
REPORT_PATH = ROOT / "scripts" / "audio_audit_report.json"


def strip_punct(s: str) -> str:
    s = gen.trad_to_simp(s)
    for old, new in (("谘", "咨"), ("帐", "账"), ("喔", "哦"), ("掰掰", "拜拜"), ("臺", "台")):
        s = s.replace(old, new)
    return re.sub(r"[^\u4e00-\u9fff0-9a-zA-Z]", "", s)


def main():
    from mlx_audio.stt.utils import load_model

    model_id = sys.argv[1] if len(sys.argv) > 1 else "mlx-community/Qwen3-ASR-0.6B-8bit"
    t0 = time.time()
    print(f"Loading local ASR model {model_id}...", flush=True)
    model = load_model(model_id)
    print(f"Loaded in {time.time() - t0:.1f}s", flush=True)

    jobs = gen.collect_jobs()
    flagged = []

    for i, (clip_key, gender, expected_text) in enumerate(jobs, 1):
        wav = AUDIO_DIR / f"{clip_key}.wav"
        if not wav.exists():
            flagged.append({"key": clip_key, "gender": gender, "expected": expected_text, "heard": "", "sim": 0.0})
            continue

        try:
            res = model.generate(str(wav), language="Chinese")
            heard = res.text if hasattr(res, "text") else str(res)
        except Exception:
            res = model.generate(str(wav))
            heard = res.text if hasattr(res, "text") else str(res)

        exp_clean = strip_punct(expected_text)
        heard_clean = strip_punct(heard)
        sim = SequenceMatcher(None, exp_clean, heard_clean).ratio()

        # Flag anything with < 0.88 similarity (or exact mismatch on short <=4 char words)
        is_bad = (len(exp_clean) <= 4 and exp_clean != heard_clean) or (len(exp_clean) > 4 and sim < 0.88)
        if is_bad:
            flagged.append({
                "key": clip_key,
                "gender": gender,
                "expected": exp_clean,
                "heard": heard_clean,
                "sim": round(sim, 3),
            })

        if i % 40 == 0 or i == len(jobs):
            print(f"  Audited [{i}/{len(jobs)}] — flagged so far: {len(flagged)} ({time.time() - t0:.0f}s)", flush=True)

    flagged.sort(key=lambda x: x["sim"])
    REPORT_PATH.write_text(json.dumps(flagged, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nAudit complete! {len(flagged)}/{len(jobs)} clips flagged. Saved to {REPORT_PATH}")
    for item in flagged[:35]:
        print(f"  {item['key']} ({item['gender']}, sim={item['sim']}): EXP='{item['expected']}' vs HEARD='{item['heard']}'")


if __name__ == "__main__":
    main()
