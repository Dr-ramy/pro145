// hooks/useSpeech.ts
"use client";

import { useRef, useCallback, useState, useEffect } from 'react';

export function useSpeech() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 🏗️ تحميل أصوات المتصفح مسبقاً في الخلفية (مهم جداً لتجنب التأخير في أول نطق)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const speak = useCallback((text: string, npcName?: string, voice: 'male' | 'female' = 'female') => {
    // 1. إيقاف أي نطق سابق لضمان عدم تداخل الأصوات
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);

    // كشف اللغة تلقائياً
    const isArabic = /[\u0600-\u06FF]/.test(text);

    // ====================================================
    // 👩 مسار الصوت النسائي (عبر الخادم الوكيل / جوجل API)
    // ====================================================
    if (voice === 'female') {
      const langCode = isArabic ? 'ar' : 'en';
      
      // نرسل طلب للخادم
      const url = `/api/tts?text=${encodeURIComponent(text)}&lang=${langCode}&gender=female`;
      const audio = new Audio(url);
      audioRef.current = audio;

      // ربط حالة الصوت باللعبة
      audio.onplay = () => setIsSpeaking(true);
      audio.onended = () => setIsSpeaking(false);
      audio.onerror = (e) => {
        console.error("⚠️ فشل تشغيل الصوت النسائي من الخادم:", e);
        setIsSpeaking(false);
      };

      audio.play().catch(err => {
        console.warn("⚠️ المتصفح منع التشغيل التلقائي للصوت:", err);
        setIsSpeaking(false);
      });
    } 
    // ====================================================
    // 👨 مسار الصوت الرجالي (مجاني عبر متصفح المستخدم)
    // ====================================================
    else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // ضبط لغة المتصفح
        utterance.lang = isArabic ? 'ar-SA' : 'en-US';
        
        // 🪄 السحر الهندسي: خفض طبقة الصوت لجعله يبدو كصوت رجالي عميق
        utterance.pitch = 0.6; // (1 طبيعي، 0.6 أعمق وأخشن)
        utterance.rate = 0.95; // إبطاء السرعة قليلاً ليكون الشرح مفهوماً

        // البحث عن أفضل صوت عربي متاح في جهاز المستخدم
        const voices = window.speechSynthesis.getVoices();
        const arabicVoice = voices.find(v => v.lang.includes('ar'));
        if (arabicVoice) {
          utterance.voice = arabicVoice;
        }

        // ربط أحداث المتصفح بحالة اللعبة
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
          console.error("⚠️ فشل تشغيل الصوت الرجالي من المتصفح:", e);
          setIsSpeaking(false);
        };

        window.speechSynthesis.speak(utterance);
      } else {
        console.warn("⚠️ متصفحك الحالي لا يدعم تقنية Web Speech API");
      }
    }
  }, []);

  const stop = useCallback(() => {
    // إيقاف الخادم
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    // إيقاف المتصفح
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking };
}