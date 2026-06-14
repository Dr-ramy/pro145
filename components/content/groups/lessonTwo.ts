import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonTwo = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "2vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "2act1", text: " تهيئة", icon: "activity" },  
    { type: "modal", id: "yt-lesson1", text: " تمهيد   ", icon: "intro" },
    { type: "button", id: "2vid1", text: " المظاهر البشرية  ", icon: "video" },
    { type: "button", id: "2act2", text: " نشاط", icon: "activity" },  
    { type: "button", id: "2vid2", text: "  محدودية الموارد  ", icon: "video" },
    { type: "button", id: "2act3", text: " نشاط", icon: "activity" },  
    { type: "button", id: "2vid3", text: "  الزراعة والثروة الحيوانية ", icon: "video" },
    { type: "button", id: "2act4", text: " نشاط", icon: "activity" },
    { type: "modal", id: "yt-lesson2", text: " اكتشاف النفط   ", icon: "intro" },
    { type: "button", id: "2act5", text: " نشاط", icon: "activity" },
    { type: "button", id: "2vid4", text: " الصناعة  ", icon: "video" },
    { type: "button", id: "2act6", text: " نشاط", icon: "activity" },
    { type: "button", id: "2act7", text: " تقويم ", icon: "activity" },
    { type: "button", id: "2act8", text: "   نشاط إثرائي", icon: "activity" },


],

  videoMap: 
  {
    "2vid0": "/videos/vid2/vid0.mp4",
    "2vid1": "/videos/vid2/vid1.mp4",
    "2vid2": "/videos/vid2/vid2.mp4",
    "2vid3": "/videos/vid2/vid3.mp4",
    "2vid4": "/videos/vid2/vid4.mp4",
  },

  formLinks: 
  {
    "2act1": " https://forms.gle/SUsfooRrU6GUZgxu7   ",
    "2act2": " https://forms.gle/xfHqJyuM3XcvnhFm6    ",
    "2act3": " https://forms.gle/kmEGwbzzdrBgPBik7    ",
    "2act4": " https://forms.gle/uBSTt5Jn85NedWSF9    ",
    "2act5": " https://forms.gle/Vui7DTENvdsbRmrK9   ",
    "2act6": " https://forms.gle/hHcUqUzFriNVRXvJA    ",
    "2act7": " https://forms.gle/n1rdNe5gZV3HsrH97    ",
    "2act8": " https://forms.gle/M94ZNuFPUVa1FeRP8    ",
    "2act9": "     ",
    "2act10": "      ",
    "2act11": "     ",
    "2act12": "    ",
    "2act13": "    ",
    "2act14": "    ",
    "2act15": "   ",
    
  },
}