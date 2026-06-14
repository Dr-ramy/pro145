// hooks/useGemini.ts
"use client";

import { useState } from 'react';
import axios from 'axios';

export function useGemini() {
  const [loading, setLoading] = useState(false);

  const askGemini = async (message: string): Promise<string> => {
    if (!message.trim()) return "الرسالة فارغة.";
    
    setLoading(true);
    try {
      // 1. التعديل المعماري: تغليف الرسالة النصية لتطابق هيكل (contents) القياسي لـ Gemini
      const contents = [
        {
          role: "user",
          parts: [{ text: message }],
        }
      ];

      // إرسال الطلب بالهيكل الصحيح الذي يتوقعه الخادم (app/api/gemini/route.ts)
      const response = await axios.post('/api/gemini', { contents });
      
      // 2. التعديل المعماري: الخادم الخاص بنا يرجع البيانات في المتغير (text) وليس (response)
      return response.data.text || "لم يتمكن المساعد من الرد.";
      
    } catch (err) {
      console.error("Gemini error:", err);
      return "⚠️ حدث خطأ في الاتصال بالذكاء الاصطناعي.";
    } finally {
      setLoading(false);
    }
  };

  return { askGemini, loading };
}