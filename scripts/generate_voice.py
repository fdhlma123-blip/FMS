import asyncio
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

import edge_tts
from gtts import gTTS

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "audio"
VOICEOVER_FILE = ROOT / "src" / "voiceover.json"
FPS = 30
TAIL_FRAMES = 24


async def synthesize_edge(text: str, target: Path, voice: str, rate: str) -> None:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, volume="+0%")
    await communicate.save(str(target))


def synthesize_google(text: str, target: Path) -> None:
    gTTS(text=text, lang="ar", slow=False).save(str(target))


def synthesize_espeak(text: str, target: Path) -> None:
    executable = shutil.which("espeak-ng")
    if not executable:
        raise RuntimeError("espeak-ng is not installed")
    with tempfile.TemporaryDirectory() as temp_dir:
        wav = Path(temp_dir) / "fallback.wav"
        subprocess.run(
            [executable, "-v", "ar", "-s", "145", "-w", str(wav), text],
            check=True,
            capture_output=True,
        )
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-q:a", "3", str(target)],
            check=True,
            capture_output=True,
        )


async def main():
    data = json.loads(VOICEOVER_FILE.read_text(encoding="utf-8"))
    voice = os.environ.get("FMS_VOICE", data.get("voice", "ar-SA-HamedNeural"))
    rate = data.get("rate", "+0%")
    OUT.mkdir(parents=True, exist_ok=True)
    durations = {}
    providers = {}

    for scene in data["scenes"]:
        scene_id = scene["id"]
        text = scene["text"]
        target = OUT / f"scene-{scene_id}.mp3"
        errors = []

        try:
            await synthesize_edge(text, target, voice, rate)
            providers[scene_id] = f"edge-tts:{voice}"
        except Exception as exc:
            errors.append(f"edge-tts: {type(exc).__name__}: {exc}")
            try:
                synthesize_google(text, target)
                providers[scene_id] = "gTTS:ar"
            except Exception as google_exc:
                errors.append(f"gTTS: {type(google_exc).__name__}: {google_exc}")
                try:
                    synthesize_espeak(text, target)
                    providers[scene_id] = "espeak-ng:ar"
                except Exception as espeak_exc:
                    errors.append(f"espeak-ng: {type(espeak_exc).__name__}: {espeak_exc}")
                    raise RuntimeError(
                        f"All Arabic TTS providers failed for scene {scene_id}: " + " | ".join(errors)
                    ) from espeak_exc

        result = subprocess.run(
            [
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1", str(target)
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        seconds = float(result.stdout.strip())
        if seconds <= 0:
            raise RuntimeError(f"Generated audio is empty for scene {scene_id}")
        durations[scene_id] = max(1, round(seconds * FPS) + TAIL_FRAMES)
        print(
            f"{scene_id}: {seconds:.2f}s narration; "
            f"{durations[scene_id]} frames including visual tail; "
            f"provider={providers[scene_id]}"
        )

    generated = ROOT / "src" / "generated"
    generated.mkdir(parents=True, exist_ok=True)
    (generated / "voice-durations.json").write_text(
        json.dumps(durations, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (generated / "voice-providers.json").write_text(
        json.dumps(providers, ensure_ascii=False, indent=2), encoding="utf-8"
    )


if __name__ == "__main__":
    asyncio.run(main())
