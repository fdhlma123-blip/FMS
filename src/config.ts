import voiceover from "./voiceover.json";

export type SceneData = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  narration: string;
  visual: "hook" | "problem" | "pipeline" | "benefits" | "cta";
  accent: string;
  keywords: string[];
};

const sceneBlueprints = [
  {
    id: "hook",
    eyebrow: "إنتاج ثقيل… من جهاز خفيف",
    title: "هاتفك لا يتحمّل الرندر؟",
    subtitle: "اكتب من الجوال، ودع السحابة تعمل",
    visual: "hook",
    accent: "#38BDF8",
    keywords: ["هاتف", "رندر", "سحابة"]
  },
  {
    id: "problem",
    eyebrow: "المشكلة ليست في فكرتك",
    title: "لماذا ترهق هاتفك؟",
    subtitle: "حرارة • بطارية • أدوات ثقيلة",
    visual: "problem",
    accent: "#FB7185",
    keywords: ["حرارة", "بطارية", "FFmpeg"]
  },
  {
    id: "pipeline",
    eyebrow: "الحل: انقل التنفيذ إلى السحابة",
    title: "من الجوال إلى ملف جاهز",
    subtitle: "مسار عمل آلي من أربع محطات",
    visual: "pipeline",
    accent: "#38BDF8",
    keywords: ["Mobile", "GitHub", "Actions", "Artifacts"]
  },
  {
    id: "benefits",
    eyebrow: "ماذا تكسب؟",
    title: "وقت أقل… وإنتاج أكثر",
    subtitle: "ثلاث مزايا عملية",
    visual: "benefits",
    accent: "#A855F7",
    keywords: ["مجاني ضمن الحدود", "أتمتة", "Artifacts"]
  },
  {
    id: "cta",
    eyebrow: "ابدأ من هاتفك",
    title: "فكرتك تستحق أن تُنفّذ",
    subtitle: "أول رندر سحابي يبدأ بخطوة",
    visual: "cta",
    accent: "#22C55E",
    keywords: ["ابدأ الآن", "Cloud Render"]
  }
] satisfies Omit<SceneData, "narration">[];

const narrationById = Object.fromEntries(voiceover.scenes.map((scene) => [scene.id, scene.text]));

export const videoConfig = {
  title: "كيف تشغّل المهام الثقيلة مجاناً على GitHub Actions من الجوال فقط؟",
  description: "شرح عملي لنقل التثبيت والبناء والرندر من الهاتف إلى GitHub Actions",
  voice: voiceover.voice,
  fps: 30,
  scenes: sceneBlueprints.map((scene) => ({
    ...scene,
    narration: narrationById[scene.id] ?? ""
  })) satisfies SceneData[]
};
