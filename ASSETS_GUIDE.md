# Interwoven — Custom Logo, Character, Background & Audio Asset Guide

You can swap in your own logo, character designs, location backgrounds, and recorded Chinese voiceover files anytime — no build step required.

## 1. Brand Logo (`assets/logo.png`)

Drop your logo image into `assets/` using one of these filenames:
- `assets/logo.png` (preferred — transparent PNG)
- `assets/logo.svg`
- `assets/logo.webp`

The hub and all 4 standalone games automatically detect and display your logo in the header bar (and you can also preview it immediately inside the **Characters & Assets** studio).

## 2. Character Art (`assets/characters/`)

Drop PNG, WebP, JPG, or SVG files into `assets/characters/` using these exact filenames:

| Character | Game | Filename |
|---|---|---|
| **Officer Lin (林警官)** | Police Station (`games/police-station.html`) | `assets/characters/police_officer.png` |
| **Attendant Chen (陳站務員)** | Train & MRT Station (`games/train-station.html`) | `assets/characters/station_attendant.png` |
| **Nurse Wang (王護理師)** | Clinic & Healthcare (`games/healthcare.html`) | `assets/characters/nurse.png` |
| **Dr. / Pharmacist Wu (吳醫師・吳藥師)** | Clinic & Healthcare (`games/healthcare.html`) | `assets/characters/doctor.png` |
| **Clerk Mei-Ling (美玲店員)** | Supermarket & Convenience Store (`games/supermarket.html`) | `assets/characters/store_clerk.png` |

**Recommended specs:**
- Transparent background PNG or WebP (waist-up / 3/4 portrait facing the player in first-person view).
- Ideal size: `700 × 900 px` (or any portrait aspect ratio; the game scales and anchors characters smoothly above the dialogue counter).

## 3. Location Backgrounds (`assets/backgrounds/`)

Optional custom full-screen first-person backgrounds (`.png`, `.webp`, or `.jpg`):

- `assets/backgrounds/police_station.png`
- `assets/backgrounds/train_station.png`
- `assets/backgrounds/healthcare.png`
- `assets/backgrounds/supermarket.png`

If absent, each game displays its built-in full-screen illustrated Taiwan scene with clickable interactive hotspots.

## 4. Local Qwen3-TTS Male & Female Voiceover (Apple Silicon MLX — No API Key)

Interwoven supports running **Qwen3-TTS (`Qwen3-TTS-12Hz-0.6B-CustomVoice-8bit`) 100% locally** on Apple Silicon Macs via `mlx-audio` (no cloud account or API key needed):

| Role / Character | Gender | Local Qwen3-TTS Speaker | Style |
|---|---|---|---|
| **Officer Lin (林警官)** | Male | `Dylan` | Clear, warm young male |
| **Attendant Chen (陳站務員)** | Male | `Eric` | Lively, friendly male |
| **Dr. / Pharmacist Wu (吳醫師)** | Male | `Uncle_Fu` | Low, mellow, reassuring male |
| **Nurse Wang (王護理師)** | Female | `Serena` | Warm, gentle female |
| **Clerk Mei-Ling (美玲店員)** | Female | `Vivian` | Bright, crisp female |
| **Vocabulary & Player Replies** | Both (`Female` / `Male` toggle) | `Serena` (`_f.wav`) + `Dylan` (`_m.wav`) | Switchable live in Hub & Vocab Decks |

To run locally:
```bash
.venv-tts/bin/python scripts/generate_qwen_local_mlx.py --overwrite
```
*(Or use `scripts/generate_qwen_tts.py` if you prefer the Alibaba Cloud DashScope API.)*
