import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonThree = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "3vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "3act1", text: " تهيئة", icon: "activity" },              
    { type: "button", id: "3vid1", text: " تأسيس مجلس التعاون  ", icon: "video" },
    { type: "button", id: "3vid2", text: "  إنشاء المجلس ", icon: "video" },
    { type: "button", id: "3vid3", text: "  أجهزة المجلس  ", icon: "video" },
    { type: "button", id: "3act2", text: " نشاط", icon: "activity" },              
    { type: "modal", id: "yt-lesson3", text: "أهداف المجلس", icon: "intro", time: "" },
    { type: "button", id: "3act3", text: " نشاط", icon: "activity" },              
    { type: "button", id: "3act4", text: " التقويم ", icon: "activity" },
    { type: "button", id: "3act5", text: " نشاط إثرائي ", icon: "activity" },

],

  videoMap: 
  {
    "3vid0": "/videos/vid3/vid0.mp4",
    "3vid1": "/videos/vid3/vid1.mp4",
    "3vid2": "/videos/vid3/vid2.mp4",
    "3vid3": "/videos/vid3/vid3.mp4",
  },

  formLinks: 
  {
    "3act1": "  https://forms.gle/hMMmz7oUDdiKT6t98    ",
    "3act2": "  https://forms.gle/v3KRo3mJKNsJAqU1A  ",
    "3act3": "  https://forms.gle/UL9rF8eyoosvj56C9  ",
    "3act4": "  https://forms.gle/FDJrFAN3pTSgHWiw7  ",
    "3act5": "  https://forms.gle/x8xpLTDQygY7WrnZ6  ",
    "3act6": "    ",
    "3act7": "    ",
    "3act8": "    ",
    "3act9": "    ",
    "3act10": "     ",
    "3act11": "     ",
    "3act12": "     ",
    "3act13": "     ",

  },
}