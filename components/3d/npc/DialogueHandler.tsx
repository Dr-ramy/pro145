'use client';

import React, { useEffect, useState, useRef } from 'react';
import { npcFAQs, FAQEntry, NPCData } from '@/hooks/npcDialogues';
import DialogueSystem from '@/components/3d/npc/DialogueSystem';
import { useSTT } from '@/hooks/useSTT';
import { useSpeech } from '@/hooks/useSpeech';
import { useGemini } from '@/hooks/useGemini';

interface DialogueHandlerProps {
  npcName: string | null;
  onClose?: () => void;
}

export default function DialogueHandler({ npcName, onClose }: DialogueHandlerProps) {
  const [dialogueNode, setDialogueNode] = useState<{ message: string } | null>(null);
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);
  
  // 🏗️ الحارس المعماري: لمنع تكرار الصوت المزدوج في وضع التطوير
  const hasGreeted = useRef<string | null>(null);

  const {
    transcript,
    startListening,
    stopListening,
    listening,
    reset,
  } = useSTT();

  const { speak, stop } = useSpeech();
  const { askGemini } = useGemini();

  // إظهار الترحيب عند تغيير الشخصية
  useEffect(() => {
    if (!npcName) {
      // 🏗️ تصفير الحارس عند إغلاق الحوار لتتمكن من التحدث معه لاحقاً
      hasGreeted.current = null;
      return;
    }

    // 🏗️ منع التشغيل المزدوج: إذا رحبت الشخصية بك بالفعل، لا تكرر الصوت
    if (hasGreeted.current === npcName) return;
    hasGreeted.current = npcName;

    const npcData: NPCData | undefined = npcFAQs[npcName];
    if (!npcData) {
      handleGeminiStart('مرحباً / Hello');
      return;
    }

    setDialogueNode({ message: npcData.greeting });
    // التعديل 1: إرسال نوع الصوت (ذكر/أنثى) للترحيب
    speak(npcData.greeting, npcName, npcData.voice);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [npcName]);

  // عند انتهاء اللاعب من التحدث في المايكروفون
  useEffect(() => {
    if (transcript) {
      handlePlayerMessage(transcript);
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript]);

  const handlePlayerMessage = async (message: string) => {
    if (!npcName) return;

    const npcData: NPCData | undefined = npcFAQs[npcName];
    const faqs: FAQEntry[] = npcData?.faqs || [];
    const normalizedMsg = message.toLowerCase().trim();

    // البحث عن تطابق كامل في الأسئلة المبرمجة مسبقاً
    let matched = faqs.find(
      (faq) => normalizedMsg === faq.question.toLowerCase().trim()
    );

    // البحث عن تطابق جزئي بالكلمات المفتاحية
    if (!matched) {
      matched = faqs.find((faq) =>
        faq.keywords?.some((keyword) => normalizedMsg.includes(keyword))
      );
    }

    if (matched) {
      // التعديل 2: إرسال نوع الصوت للإجابات الجاهزة
      speak(matched.answer, npcName, npcData?.voice);
      setDialogueNode({ message: matched.answer });
      return;
    }

    // إذا لم يجد إجابة جاهزة، يحول السؤال للذكاء الاصطناعي
    handleGeminiStart(message);
  };

  const handleGeminiStart = async (prompt: string) => {
    // واجهة انتظار ثنائية اللغة
    setDialogueNode({ message: 'لحظة من فضلك... / Thinking...' });

    const context = conversationHistory.join('\n');
    
    // الذكاء الاصطناعي ثنائي اللغة (المرآة اللغوية)
    const fullPrompt = `
أنت شخصية افتراضية (NPC) ودودة ومفيدة داخل بيئة تعليمية.
التعليمات الصارمة:
- أجب **بنفس اللغة** التي يتحدث بها اللاعب (إذا تحدث اللاعب بالعربية أجب بالعربية، وإذا تحدث بالإنجليزية أجب بالإنجليزية).
- اجعل إجاباتك قصيرة جداً (جملة أو جملتين كحد أقصى).
- حافظ على سياق الحوار السابق.

السياق:
${context}

اللاعب: ${prompt}
الشخصية:
    `.trim();

    const reply = await askGemini(fullPrompt);
    
    // استخراج بيانات الشخصية لمعرفة الجنس
    const npcData: NPCData | undefined = npcName ? npcFAQs[npcName] : undefined;
    
    // التعديل 3: إرسال نوع الصوت لإجابات الذكاء الاصطناعي
    speak(reply, npcName || undefined, npcData?.voice);
    setDialogueNode({ message: reply });

    setConversationHistory((prev) => [
      ...prev,
      `اللاعب: ${prompt}`,
      `الشخصية: ${reply}`,
    ]);
  };

  const closeDialogue = () => {
    setDialogueNode(null);
    stop();
    reset();
    stopListening();
    if (onClose) onClose(); 
  };

  return (
    <>
      {dialogueNode && (
        <DialogueSystem
          dialogue={{
            message: dialogueNode.message,
            options: ['إغلاق / Close'],
          }}
          onSubmit={handlePlayerMessage}
          onOptionClick={closeDialogue}
          onClose={closeDialogue}
          onStartListening={() => {
            if (listening) {
              stopListening();
            } else {
              // التعديل 4: إيقاف نطق الشخصية فوراً قبل فتح المايك لمنع الصدى
              stop(); 
              
              // ضبط المايكروفون للاستماع للعربية كأولوية قصوى
              startListening('ar-SA');
            }
          }}
          listening={listening}
        />
      )}
    </>
  );
}