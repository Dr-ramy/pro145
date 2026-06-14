// PrePost.ts
export type SidebarExtraAction =
  | { type: "openUrl"; url: string; target?: "_self" | "_blank" }
  | { type: "openRoute"; route: string }
  | { type: "openModal"; modalId: string };

export type SidebarExtraItem = {
  id: string;
  text: string;
  icon: "cog" | "quiz" | "chat" | "robot" | "video";
  action: SidebarExtraAction;
};

export type ModalKey = "gemini-1" | "gemini-2" | "gemini-3" | "gemini-4";

export type ModalSpec =
  | { id: string; kind: "gemini"; key: ModalKey }
  | { id: string; kind: "iframe"; title: string; iframeUrl: string };

export type CurriculumMeta = {
  units: Array<{
    id: string;
    title: string;
    lessons: Array<{
      id: string; // لازم يطابق lessonKey في LessonData
      title: string;
    }>;
  }>;
  beforeLearningItems: SidebarExtraItem[];
  afterLearningItems: SidebarExtraItem[];
  modals: ModalSpec[];
};

// =========================
// Group 1
// =========================
const GROUP_1: CurriculumMeta = {
  units: [
{
    id: "unit-1",
    title: "مجلس التعاون لدول الخليج العربية",
    lessons: [
      { id: "lesson_one", title: "المظاهر الطبيعية " },
      { id: "lesson_two", title: "المظاهر البشرية " },
      { id: "lesson_three", title: "تأسيس مجلس التعاون " },
      { id: "lesson_four", title: "إنجازات مجلس التعاون " },
      { id: "lesson_five", title: "التحديات والمستقبل لمجلس التعاون " }
    ]
  },
  {
    id: "unit-2",
    title: "الأنظمة واللوائح",
    lessons: [
      { id: "lesson_six", title: "مفهوم الأنظمة واللوائح" },
      { id: "lesson_seven", title: "مجالات الأنظمة واللوائح" },
      { id: "lesson_eight", title: "فوائد الأنظمة واللوائح" }
    ]
  },
  {
    id: "unit-3",
    title: "العالم العربي والإسلامي",
    lessons: [
      { id: "lesson_nine", title: "الخصائص الطبيعية للعالم العربي والإسلامي" },
      { id: "lesson_ten", title: "الخصائص البشرية للعالم العربي والإسلامي" },
      { id: "lesson_eleven", title: "الوحدات السياسية في العالم العربي والإسلامي" },
      { id: "lesson_twelve", title: "التحديات الاقتصادية والاجتماعية" }
    ]
  },
  {
    id: "unit-4",
    title: "التحديات والهوايات",
    lessons: [
      { id: "lesson_thirteen", title: "أولويات التخطيط" },
      { id: "lesson_fourteen", title: "إدارة الوقت" },
      { id: "lesson_fifteen", title: "تقويم التخطيط" },
      { id: "lesson_sixteen", title: "الهوايات" }
    ]
  },
  {
    id: "unit-5",
    title: " الاقتصاد",
    lessons: [
      { id: "lesson_seventeen", title: "النشاط الاقتصادي" },
      { id: "lesson_eighteen", title: "التنوع الاقتصادي" }
    ]
  }
  ],

  beforeLearningItems: [
    {
      id: "pre-quiz",
      text: "الاختبار القبلي",
      icon: "quiz",
      action: {
        type: "openUrl",
        url: "https://forms.gle/HFfJzVedzLsJX8vA6  ",
        target: "_blank",
      },
    },
    {
      id: "uxai-room",
      text: "منصة التعلم AI",
      icon: "robot",
      action: { type: "openRoute", route: "/uxai" },
    },
        {
      id: "ux3D-room",
      text: "منصة التعلم 3D",
      icon: "cog",
      action: { type: "openRoute", route: "/scenes" },
    },
    {
      id: "chat-room",
      text: "غرفة المحادثة",
      icon: "chat",
      action: { type: "openRoute", route: "/chat" },
    },
   /* 
    {
      id: "ai-assistant",
      text: "تطبيق التدريس الحقيقي",
      icon: "cog",
      action: { type: "openModal", modalId: "yt-lesson1" },
    },

        {
      id: "mindmap",
      text: "Google Earth",
      icon: "cog",
      action: {
        type: "openUrl",
        url: " https://earth.google.com/web/ ",
        target: "_blank",
      },
    },
   
    {
      id: "ai-assistant2",
      text: "2الاستقصاء بالذكاء الاصطناعي",
      icon: "robot",
      action: { type: "openRoute", route: "/coco" },
    },
*/
  ],

  afterLearningItems: [
    {
      id: "post-quiz",
      text: "الاختبار البعدي",
      icon: "quiz",
      action: {
        type: "openUrl",
        url: "https://forms.gle/nFJEhB92SmugqVjF9  ",
        target: "_blank",
      },
    },
  ],

  modals: [
    { id: "1modal", kind: "gemini", key: "gemini-1" },
    { id: "2modal", kind: "gemini", key: "gemini-2" },
    { id: "3modal", kind: "gemini", key: "gemini-3" },
    { id: "4modal", kind: "gemini", key: "gemini-4" },
    {
      id: "yt-lesson1",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "https://www.youtube.com/embed/k7i_UTifS9s?si=ylazUQHMGWBtcukr",
    },
        {
      id: "yt-lesson2",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "https://www.youtube.com/embed/CUWrJcpp3JI?si=QcbFQ4sMrhR1QwC3 ",
    },
        {
      id: "yt-lesson3",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        " https://www.youtube.com/embed/gFxtnwBOZSQ?si=tPHaUTYwc1dIenA5 ",
    },
        {
      id: "yt-lesson4",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "https://www.youtube.com/embed/urZeLKq14x0?si=AiWE9h528WsryTAY ",
    },
        {
      id: "yt-lesson5",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "https://www.youtube.com/embed/l3uX5bkn4FY?si=W3SChwdd8tpxUkwm ",
    },
      {
      id: "book1",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        " https://www.youtube.com/embed/JynZpq3jCIY?si=v_zRyvkxAd6g81nN ",
    },
          {
      id: "book2",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "  ",
    },
          {
      id: "book3",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "  ",
    },
          {
      id: "book4",
      kind: "iframe",
      title: "محتوى تعليمي",
      iframeUrl:
        "  ",
    },
          {
      id: "book5",
      kind: "iframe",
      title: "محتوى تعليمي",
      iframeUrl:
        "  ",
    },
              {
      id: "book6",
      kind: "iframe",
      title: "محتوى تعليمي",
      iframeUrl:
        "  ",
    },
          {
      id: "book7",
      kind: "iframe",
      title: "محتوى تعليمي",
      iframeUrl:
        "   ",
    },
  ],
};
//************************************************************************/

// ✅ Placeholders آمنة (نسخ مستقلة)
const GROUP_2: CurriculumMeta = structuredClone(GROUP_1);
const GROUP_3: CurriculumMeta = structuredClone(GROUP_1);
const GROUP_4: CurriculumMeta = structuredClone(GROUP_1);

export function getCurriculumMeta(
  groupId: string | number | undefined
): CurriculumMeta {
  const gid = String(groupId ?? "").trim();
  switch (gid) {
    case "2":
      return GROUP_2;
    case "3":
      return GROUP_3;
    case "4":
      return GROUP_4;
    default:
      return GROUP_1;
  }
}
