import subprocess
from pathlib import Path

OUT = Path("public/audio")
OUT.mkdir(parents=True, exist_ok=True)

commands = {
    "click.wav": [
        "ffmpeg", "-y", "-f", "lavfi", "-i", "sine=frequency=1250:sample_rate=48000:duration=0.13",
        "-af", "volume=0.18,afade=t=out:st=0.025:d=0.10", "-ac", "2", str(OUT / "click.wav")
    ],
    "pop.wav": [
        "ffmpeg", "-y", "-f", "lavfi", "-i", "sine=frequency=620:sample_rate=48000:duration=0.20",
        "-af", "volume=0.24,afade=t=out:st=0.035:d=0.16,lowpass=f=2200", "-ac", "2", str(OUT / "pop.wav")
    ],
    "impact.wav": [
        "ffmpeg", "-y", "-f", "lavfi", "-i", "sine=frequency=72:sample_rate=48000:duration=0.42",
        "-af", "volume=0.22,afade=t=out:st=0.08:d=0.34", "-ac", "2", str(OUT / "impact.wav")
    ],
    "whoosh.wav": [
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anoisesrc=color=white:sample_rate=48000:duration=0.48",
        "-af", "highpass=f=450,lowpass=f=6500,volume=0.08,afade=t=in:st=0:d=0.12,afade=t=out:st=0.20:d=0.28",
        "-ac", "2", str(OUT / "whoosh.wav")
    ]
}

for name, command in commands.items():
    subprocess.run(command, check=True, capture_output=True)
    print(f"Generated {OUT / name}")
