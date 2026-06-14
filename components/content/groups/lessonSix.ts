import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonSix = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "6vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "6act1", text: " التهيئة", icon: "activity" },  
    { type: "button", id: "6vid1", text: " مفهوم الأنظمة واللوائح  ", icon: "video" },
    { type: "button", id: "6vid2", text: " أهمية اللوائح والأنظمة  ", icon: "video" },
    { type: "button", id: "6act2", text: " نشاط ", icon: "activity" },
    { type: "button", id: "6act3", text: " نشاط ", icon: "activity" },
    { type: "button", id: "6vid3", text: " مراحل صدور الأنظمة  ", icon: "video" },
    { type: "button", id: "6act4", text: " نشاط", icon: "activity" },
    { type: "button", id: "6act5", text: "التقويم ", icon: "activity" },
    { type: "button", id: "6act6", text: " نشاط إثرائي", icon: "activity" },

],

  videoMap: 
  {
    "6vid0": "/videos/vid6/vid0.mp4",
    "6vid1": "/videos/vid6/vid1.mp4",
    "6vid2": "/videos/vid6/vid0.mp4",
    "6vid3": "/videos/vid6/vid1.mp4",
  },

  formLinks: 
  {
    "6act1":   " https://forms.gle/hfHuMRaTTgNd9YZC6 ",
    "6act2":   " https://forms.gle/M6HnKuhLxmxD6moE9 ",
    "6act3":   " https://forms.gle/Mfuuy7afU7y1wG3N9 ",
    "6act4":   " https://forms.gle/QYa5vfo1RZhFWU9M8 ",
    "6act5":   " https://forms.gle/pTTPPx8y4qfGah5v9 ",
    "6act6":   " https://forms.gle/g159F9nwYChAbD777 ",
    "6act7":   "  ",
    "6act8":   "  ",
    "6act9":   "  ",
    "6act10":  "  ",
    "6act11":  "  ",
    "6act12":  "  ",
  },
}