import asyncio
import json
import os
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "audio"
CONFIG = ROOT / "src" / "config.ts"
VOICE = os.environ.get("FMS_VOICE", "ar-SA-HamedNeural")

# Scene narration is mirrored here so Python does not need to parse TypeScript.
SCENES = [
    ("hook", "تضغط زرًّا... وفي أجزاء من الثانية، تعبر بياناتك العالم وتعود إليك بالنتيجة. كيف يحدث ذلك؟"),
    ("request", "أولًا، يحوّل المتصفح ما طلبته إلى رسالة رقمية، ويجهّزها للإرسال عبر شبكة الاتصال."),
    ("server", "يساعد نظام أسماء النطاقات، أو دي إن إس، جهازك في العثور على عنوان الخادم الذي يستضيف الموقع."),
    ("packets", "تُقسَّم البيانات إلى حزم صغيرة. تمر عبر أجهزة التوجيه، وقد تسلك الحزم مسارات مختلفة نحو الوجهة."),
    ("response", "يستقبل الخادم الطلب، ويرسل البيانات المطلوبة. ثم يعيد جهازك تجميع الحزم لتظهر الصفحة أمامك."),
    ("outro", "هذه هي رحلة النقرة باختصار. إذا أعجبك هذا الشرح، تابعنا لمزيد من القصص التقنية المبسّطة.")
]

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    durations = {}
    for scene_id, text in SCENES:
        target = OUT / f"scene-{scene_id}.mp3"
        communicate = edge_tts.Communicate(text=text, voice=VOICE, rate="+2%", volume="+0%")
        await communicate.save(str(target))
        result = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(target)],
            check=True, capture_output=True, text=True
        )
        seconds = float(result.stdout.strip())
        durations[scene_id] = max(1, round(seconds * 30) + 24)
        print(f"{scene_id}: {seconds:.2f}s -> {durations[scene_id]} frames")
    generated = ROOT / "src" / "generated"
    generated.mkdir(parents=True, exist_ok=True)
    (generated / "voice-durations.json").write_text(json.dumps(durations, ensure_ascii=False, indent=2), encoding="utf-8")

if __name__ == "__main__":
    asyncio.run(main())
