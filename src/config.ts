import voiceover from "./voiceover.json";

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

const sceneBlueprints = [
  {
    id: "hook",
    eyebrow: "رحلة في أجزاء من الثانية",
    title: "أين تذهب نقرتك؟",
    subtitle: "من هاتفك إلى العالم ثم تعود",
    visual: "network",
    accent: "#36D6C5",
    keywords: ["نقرة", "بيانات", "العالم"]
  },
  {
    id: "request",
    eyebrow: "الخطوة الأولى",
    title: "طلبك يبدأ من جهازك",
    subtitle: "المتصفح يحوّل العنوان إلى طلب رقمي",
    visual: "flow",
    accent: "#8B7CFF",
    keywords: ["المتصفح", "طلب", "شبكة"]
  },
  {
    id: "server",
    eyebrow: "الخطوة الثانية",
    title: "العثور على الخادم",
    subtitle: "DNS يربط اسم الموقع بعنوانه",
    visual: "network",
    accent: "#FFB86B",
    keywords: ["DNS", "الخادم", "العنوان"]
  },
  {
    id: "packets",
    eyebrow: "الخطوة الثالثة",
    title: "البيانات تسافر كحزم",
    subtitle: "مسارات متعددة، ووجهة واحدة",
    visual: "flow",
    accent: "#36D6C5",
    keywords: ["حزم", "موجّه", "مسارات"]
  },
  {
    id: "response",
    eyebrow: "الخطوة الرابعة",
    title: "الخادم يردّ",
    subtitle: "ثم يعيد جهازك تجميع الحزم",
    visual: "metric",
    accent: "#FF6F91",
    keywords: ["استجابة", "تجميع", "صفحة"]
  },
  {
    id: "outro",
    eyebrow: "الخلاصة",
    title: "كل هذا... في لحظات",
    subtitle: "الإنترنت شبكة تتعاون فيها مليارات الأجهزة",
    visual: "cta",
    accent: "#8B7CFF",
    keywords: ["تابعنا", "تقنية", "معرفة"]
  }
] satisfies Omit<SceneData, "narration">[];

const narrationById = Object.fromEntries(voiceover.scenes.map((scene) => [scene.id, scene.text]));

export const videoConfig = {
  title: "كيف تنتقل البيانات عبر الإنترنت؟",
  description: "رحلة البيانات في أجزاء من الثانية",
  voice: voiceover.voice,
  fps: 30,
  scenes: sceneBlueprints.map((scene) => ({
    ...scene,
    narration: narrationById[scene.id] ?? ""
  })) satisfies SceneData[]
};
