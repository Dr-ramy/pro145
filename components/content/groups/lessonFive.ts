import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonFive = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "5vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "5act1", text: " التهيئة", icon: "activity" },  
    { type: "button", id: "5vid1", text: "  التحديات والمستقبل لمجلس التعاون ", icon: "video" },
    { type: "button", id: "5vid2", text: " مشكلة العمالة الوافدة  ", icon: "video" },
    { type: "button", id: "5act2", text: " نشاط ", icon: "activity" },
    { type: "modal", id: "yt-lesson5", text: " البطالة في دول مجلس التعاون   ", icon: "intro" },
    { type: "button", id: "5act3", text: " حلول الحد من البطالة ", icon: "activity" },
    { type: "button", id: "5act4", text: " نشاط", icon: "activity" },
    { type: "button", id: "5vid3", text: "  مشكلة التلوث البيئي ", icon: "video" },
    { type: "button", id: "5act5", text: "نشاط ", icon: "activity" },
    { type: "button", id: "5vid4", text: "  مشكلة التصحر ", icon: "video" },
    { type: "button", id: "5act6", text: " نحو مستقبل خليجي أفضل ", icon: "activity" },
    { type: "button", id: "5act7", text: " تقويم ", icon: "activity" },
    { type: "button", id: "5act8", text: " النشاط الإثرائي ", icon: "activity" },
],

  videoMap: 
  {
    "5vid0": "/videos/vid5/vid0.mp4",
    "5vid1": "/videos/vid5/vid1.mp4",
    "5vid2": "/videos/vid5/vid2.mp4",
    "5vid3": "/videos/vid5/vid3.mp4",
    "5vid4": "/videos/vid5/vid4.mp4",
  },

  formLinks: 
  {
    "5act1":   " https://forms.gle/yqUDP9yeMnfsUyNp9 ",
    "5act2":   " https://forms.gle/g8sbAjksUTs2yCYz6 ",
    "5act3":   " https://forms.gle/3fMtsGVFBPePpkei6 ",
    "5act4":   " https://forms.gle/YH11WK9dZrchmgbBA ",
    "5act5":   " https://forms.gle/UWMqNurRtbqCi31T8 ",
    "5act6":   " https://forms.gle/74jvE8oJ4do1dQmH9 ",
    "5act7":   " https://forms.gle/g7wEMD9MVojSxsYM7 ",
    "5act8":   " https://forms.gle/9AQ1sHJCLJRXBATH8 ",
    "5act9":   "  ",
    "5act10":  "  ",
    "5act11":  "  ",
    "5act12":  "  ",
  },
}