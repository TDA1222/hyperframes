"""Synthesize the V4 narration and measure the speech cues used by the animation."""

import argparse
import hashlib
import json
import os
import subprocess
import unicodedata
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent
VOICE = "Adam"
TEMPERATURE = 0.45
MODEL = "pnnbao-ump/VieNeu-TTS-v3-Turbo"

PRONUNCIATIONS = {
    "BSDO": "bi ét đi ô",
    "Customer 360": "Customer ba sáu mươi",
    "CRM": "xi a em",
    "KPI": "cây pi ai",
}


def letters(text):
    return "".join(c for c in unicodedata.normalize("NFC", text) if c.isalnum()).casefold()


def spoken(text):
    for label, pronunciation in PRONUNCIATIONS.items():
        text = text.replace(label, pronunciation)
    return text


def trim(audio, rate):
    audible = np.flatnonzero(np.abs(audio) > 0.005)
    if not len(audible):
        raise ValueError("VieNeu returned silent audio")
    cut = audio[max(0, audible[0] - round(rate * 0.035)):audible[-1] + round(rate * 0.065)]
    fade = round(rate * 0.008)
    cut[:fade] *= np.linspace(0, 1, fade)
    cut[-fade:] *= np.linspace(1, 0, fade)
    return cut


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, required=True, help="Scratch folder for model and phrase cache")
    parser.add_argument("--model-dir", type=Path, help="Local snapshot of the Turbo checkpoint")
    parser.add_argument("--codec-dir", type=Path, help="Local snapshot of the MOSS ONNX codec")
    parser.add_argument("--threads", type=int, default=2)
    args = parser.parse_args()
    args.cache = args.cache.resolve()
    args.cache.mkdir(parents=True, exist_ok=True)
    os.environ.setdefault("HF_HOME", str(args.cache / "hub"))
    os.environ.setdefault("XDG_CACHE_HOME", str(args.cache / "xdg"))
    from vieneu import Vieneu

    approved = json.loads((ROOT.parent / "approved-v4/storyboard.json").read_text())
    phrases = json.loads((ROOT / "narration-cues.json").read_text())
    for scene in approved["scenes"]:
        if letters(" ".join(phrases[str(scene["id"])].values())) != letters(scene["voice"]):
            raise ValueError(f"Scene {scene['id']} narration differs from approved V4")

    options = {}
    if args.model_dir:
        options["backbone_repo"] = str(args.model_dir)
        options["onnx_dir"] = str(args.model_dir / "onnx_update")
    if args.codec_dir:
        options["codec_dir"] = str(args.codec_dir)
    tts = Vieneu(backend="onnx", precision="fp32", threads=args.threads, **options)
    output = ROOT / "assets/voice"
    output.mkdir(exist_ok=True)
    timeline = {"provider": "VieNeu 3.8.5", "model": MODEL, "voice": VOICE,
                "region": "Nam", "gender": "male", "temperature": TEMPERATURE, "scenes": []}
    for scene in approved["scenes"]:
        number = scene["id"]
        cue_list = list(phrases[str(number)].items())
        chunks, cues = [], {}
        sample_count = 0
        for index, (key, text) in enumerate(cue_list):
            speech = spoken(text)
            digest = hashlib.sha256(f"{MODEL}|{VOICE}|{TEMPERATURE}|{speech}".encode()).hexdigest()[:12]
            take = args.cache / f"{number:02}-{key}-{digest}.wav"
            if not take.exists():
                np.random.seed(174 + number * 10 + index)
                tts.save(tts.infer(speech, voice=VOICE, temperature=TEMPERATURE), str(take))
            audio, rate = sf.read(take, dtype="float32")
            audio = trim(audio, rate)
            cues[key] = {"offset": round(sample_count / rate, 6),
                         "duration": round(len(audio) / rate, 6), "text": text}
            chunks.append(audio)
            sample_count += len(audio)
            print(f"{number:02} {key}: {len(audio) / rate:.2f}s", flush=True)
            if index + 1 < len(cue_list):
                gap = 0.50 if key == "revenue" else 0.16
                silence = np.zeros(round(rate * gap), dtype="float32")
                chunks.append(silence)
                sample_count += len(silence)

        path = output / f"scene-{number:02}.flac"
        wav = args.cache / f"scene-{number:02}-mix.wav"
        sf.write(wav, np.concatenate(chunks), rate)
        subprocess.run([
            "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", str(wav),
            "-af", "highpass=f=65,loudnorm=I=-18:TP=-2:LRA=8", "-ar", "48000", "-ac", "1",
            "-c:a", "flac", str(path),
        ], check=True)
        duration = sf.info(path).duration
        if abs(duration - sample_count / rate) > 0.02:
            raise ValueError(f"Scene {number} normalization changed the cue clock")
        timeline["scenes"].append({
            "id": number, "duration": round(duration, 6), "path": str(path.relative_to(ROOT)),
            "cues": cues,
        })
    (ROOT / "voice-timings.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
