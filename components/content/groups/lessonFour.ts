import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonFour = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "4vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "4act1", text: " التهيئة", icon: "activity" }, 
    { type: "button", id: "4act2", text: " تمهيد ", icon: "activity" },
    { type: "button", id: "4vid1", text: " إنجازات مجلس التعاون  ", icon: "video" },
    { type: "button", id: "4act3", text: " نشاط ", icon: "activity" },
    { type: "button", id: "4vid2", text: " الإنجازات السياسية  ", icon: "video" },
    { type: "modal", id: "yt-lesson4", text: " الإنجازات الأمنية والعسكرية  ", icon: "intro" },
    { type: "button", id: "4act4", text: " نشاط", icon: "activity" },
    { type: "button", id: "4vid3", text: "  إنجازات مجلس التعاون الاقتصادية    ", icon: "video" },
    { type: "button", id: "4act5", text: "نشاط ", icon: "activity" },
    { type: "button", id: "4vid4", text: "  مجلس التنسيق السعودي الاماراتي    ", icon: "video" },
    { type: "button", id: "4act6", text: " نشاط ", icon: "activity" },
    { type: "button", id: "4act7", text: " تقويم ", icon: "activity" },
    { type: "button", id: "4act8", text: " النشاط الإثرائي", icon: "activity" }

],

  videoMap: 
  {
    "4vid0": "/videos/vid4/vid0.mp4",
    "4vid1": "/videos/vid4/vid1.mp4",
    "4vid2": "/videos/vid4/vid2.mp4",
    "4vid3": "/videos/vid4/vid3.mp4",
    "4vid4": "/videos/vid4/vid4.mp4",
  },

  formLinks: 
  {
    "4act1":   " https://forms.gle/B6PDFgfBD8SbH32C9  ",
    "4act2":   " https://forms.gle/VqE3km29fFUi8T7G7  ",
    "4act3":   " https://forms.gle/3Z7KrXoqHsyFteLW7   ",
    "4act4":   " https://forms.gle/iYBzDdE195fLnuMM9   ",
    "4act5":   " https://forms.gle/XHs4HGqesomCqw8s8   ",
    "4act6":   " https://forms.gle/vwxYj2nNmDfvwh1c9   ",
    "4act7":   " https://forms.gle/S4kg6XFid1vq88TQ7   ",
    "4act8":   " https://forms.gle/mjRrhiBJRKfegai47   ",
    "4act9":   "    ",
    "4act10":  "    ",
    "4act11":  "    ",
    "4act12":  "   ",
    "4act13":  "   ",
  },
}