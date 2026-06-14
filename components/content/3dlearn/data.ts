// lib/doorsData.ts

// 1. تحديد أنواع المحتوى المسموح بها (لحماية الكود من الأخطاء الإملائية)
export type ContentType = 'video' | 'image' | 'iframe';

// 2. هندسة شكل البيانات الخاصة بكل باب (Interface)
export interface DoorInfo {
  id: string;               // المعرف الفريد للباب
  title: string;            // عنوان المودال (مثلاً: مقدمة المختبر)
  description: string;      // نص فرعي يوضح المطلوب من الطالب
  type: ContentType;        // نوع المحتوى (صورة، فيديو، أو صفحة ويب)
  url: string;              // رابط الصورة أو الفيديو أو الـ iframe
  buttonText: string;       // النص المكتوب على زر الدخول (مثلاً: ادخل المعمل)
  redirectUrl: string;      // الرابط الذي سينتقل إليه اللاعب إذا قرر الدخول
}

// 3. قاعدة البيانات المحلية (Dictionary/Record) للبحث السريع (O(1))
export const doorsData: Record<string, DoorInfo> = {
  // الباب الأول: يعرض فيديو يوتيوب
  "ele1": {
    id: "ele1",
    title: "  ele1",
    description: "شاهد هذا الفيديو التعريفي القصير قبل الدخول إلى المختبر لتعرف مهامك.",
    type: "video",
    url: "https://www.youtube.com/embed/d1yl5cQlFlQ?si=rwGPnf0CSxQ3ySJd", // استبدله برابط الفيديو الخاص بك (يجب أن يكون رابط Embed)
    buttonText: "دخول المختبر",
    redirectUrl: "/scenes/room1"
  },

  // الباب الثاني: يعرض صورة
  "ele2": {
    id: "ele2",
    title: "ele2",
    /*
    description: "هذه خريطة توضيحية لأماكن الأدوات داخل المعمل الأول.",
    type: "image",
    url: "/image/pic1.png", // تأكد من وجود الصورة في مجلد public
    buttonText: "دخول المعمل",
    redirectUrl: "/scenes/room2"
    */
    description: "يرجى قراءة هذه التعليمات واجتياز الاختبار السريع قبل السماح لك بالدخول.",
    type: "iframe",
    url: "https://www.youtube.com/embed/P1X1wBv7r5I?si=V9X_46Ck7lEb7029", 
    buttonText: "بدء التجربة",
    redirectUrl: "/scenes/room3"

  },

  // الباب الثالث: يعرض صفحة ويب (Iframe)
  "ele3": {
    id: "ele3",
    title: "ele3 ",
    description: "يرجى قراءة هذه التعليمات واجتياز الاختبار السريع قبل السماح لك بالدخول.",
    type: "iframe",
    url: "https://www.pioneersacademy.com/ar/Training-Course/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D9%88%D9%89-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A-%D8%A7%D9%84%D8%B1%D9%82%D9%85%D9%8A/2180", 
    buttonText: "بدء التجربة",
    redirectUrl: "/scenes/room3"
  }
,
    "ele4": {
    id: "ele4",
    title: "ele4 ",
    description: "يرجى قراءة هذه التعليمات واجتياز الاختبار السريع قبل السماح لك بالدخول.",
    type: "iframe",
    url: " https://www.youtube.com/embed/_DJRLMbEH9k?si=i8o5cxO-M_he1bGp", 
    buttonText: "بدء التجربة",
    redirectUrl: "/scenes/room3"
  }
  ,
    "ele5": {
    id: "ele5",
    title: "ele5 ",
    description: "يرجى قراءة هذه التعليمات واجتياز الاختبار السريع قبل السماح لك بالدخول.",
    type: "iframe",
    url: " https://www.youtube.com/embed/-d4GWyIBR94?si=Da12z_IK6l_iTcU2", 
    buttonText: "بدء التجربة",
    redirectUrl: "/scenes/room3"
  }
  ,
    "ele6": {
    id: "ele6",
    title: "ele6 ",
    description: "يرجى قراءة هذه التعليمات واجتياز الاختبار السريع قبل السماح لك بالدخول.",
    type: "iframe",
    url: "https://www.youtube.com/embed/Ra7eA3taRTs?si=TAUdXaZKBrFE8uuH", 
    buttonText: "بدء التجربة",
    redirectUrl: "/scenes/room3"
  }
};

