export type SceneData = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  narration: string;
  visual: "network" | "flow" | "metric" | "terminal" | "cta";
  accent: string;
  keywords: string[];
};

export const videoConfig = {
  title: "كيف تنتقل البيانات عبر الإنترنت؟",
  description: "رحلة البيانات في أجزاء من الثانية",
  voice: "ar-SA-HamedNeural",
  fps: 30,
  scenes: [
    {
      id: "hook",
      eyebrow: "رحلة في أجزاء من الثانية",
      title: "أين تذهب نقرتك؟",
      subtitle: "من هاتفك إلى العالم ثم تعود",
      narration: "تضغط زرًّا واحدًا... وفي أجزاء من الثانية، تعبر بياناتك العالم وتعود إليك بالنتيجة. كيف يحدث ذلك؟",
      visual: "network",
      accent: "#36D6C5",
      keywords: ["نقرة", "بيانات", "العالم"]
    },
    {
      id: "request",
      eyebrow: "الخطوة الأولى",
      title: "طلبك يبدأ من جهازك",
      subtitle: "المتصفح يحوّل العنوان إلى طلب رقمي",
      narration: "أولًا، يحوّل المتصفح ما طلبته إلى رسالة رقمية، ويجهّزها للإرسال عبر شبكة الاتصال.",
      visual: "flow",
      accent: "#8B7CFF",
      keywords: ["المتصفح", "طلب", "شبكة"]
    },
    {
      id: "server",
      eyebrow: "الخطوة الثانية",
      title: "العثور على الخادم",
      subtitle: "DNS يربط اسم الموقع بعنوانه",
      narration: "يساعد نظام أسماء النطاقات، أو دي إن إس، جهازك في العثور على عنوان الخادم الذي يستضيف الموقع.",
      visual: "network",
      accent: "#FFB86B",
      keywords: ["DNS", "الخادم", "العنوان"]
    },
    {
      id: "packets",
      eyebrow: "الخطوة الثالثة",
      title: "البيانات تسافر كحزم",
      subtitle: "مسارات متعددة، ووجهة واحدة",
      narration: "تُقسَّم البيانات إلى حزم صغيرة. تمر عبر أجهزة التوجيه، وقد تسلك الحزم مسارات مختلفة نحو الوجهة.",
      visual: "flow",
      accent: "#36D6C5",
      keywords: ["حزم", "موجّه", "مسارات"]
    },
    {
      id: "response",
      eyebrow: "الخطوة الرابعة",
      title: "الخادم يردّ",
      subtitle: "ثم يعيد جهازك تجميع الحزم",
      narration: "يستقبل الخادم الطلب، ويرسل البيانات المطلوبة. ثم يعيد جهازك تجميع الحزم لتظهر الصفحة أمامك.",
      visual: "metric",
      accent: "#FF6F91",
      keywords: ["استجابة", "تجميع", "صفحة"]
    },
    {
      id: "outro",
      eyebrow: "الخلاصة",
      title: "كل هذا... في لحظات",
      subtitle: "الإنترنت شبكة تتعاون فيها مليارات الأجهزة",
      narration: "هذه هي رحلة النقرة باختصار. إذا أعجبك هذا الشرح، تابعنا لمزيد من القصص التقنية المبسّطة.",
      visual: "cta",
      accent: "#8B7CFF",
      keywords: ["تابعنا", "تقنية", "معرفة"]
    }
  ] satisfies SceneData[]
};
