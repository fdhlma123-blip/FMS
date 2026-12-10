import asyncio
import json
import os
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "audio"
VOICEOVER_FILE = ROOT / "src" / "voiceover.json"
FPS = 30
TAIL_FRAMES = 24

async def main():
    data = json.loads(VOICEOVER_FILE.read_text(encoding="utf-8"))
    voice = os.environ.get("FMS_VOICE", data.get("voice", "ar-SA-HamedNeural"))
    rate = data.get("rate", "+0%")
    OUT.mkdir(parents=True, exist_ok=True)
    durations = {}
    for scene in data["scenes"]:
        scene_id = scene["id"]
        target = OUT / f"scene-{scene_id}.mp3"
        communicate = edge_tts.Communicate(text=scene["text"], voice=voice, rate=rate, volume="+0%")
        await communicate.save(str(target))
        result = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(target)],
            check=True, capture_output=True, text=True
        )
        seconds = float(result.stdout.strip())
        durations[scene_id] = max(1, round(seconds * FPS) + TAIL_FRAMES)
        print(f"{scene_id}: {seconds:.2f}s narration; {durations[scene_id]} frames including visual tail")
    generated = ROOT / "src" / "generated"
    generated.mkdir(parents=True, exist_ok=True)
    (generated / "voice-durations.json").write_text(
        json.dumps(durations, ensure_ascii=False, indent=2), encoding="utf-8"
    )

if __name__ == "__main__":
    asyncio.run(main())
