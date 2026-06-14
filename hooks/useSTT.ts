// hooks/useSTT.ts
"use client";

import 'regenerator-runtime/runtime'; // 🛡️ الحماية المعمارية ضد انهيار بيئة Next.js (regeneratorRuntime is not defined)
import SpeechRecognition, {
  useSpeechRecognition,
} from 'react-speech-recognition';

export function useSTT() {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  // تم تعيين اللغة الافتراضية للإنجليزية، ويمكنك استدعاؤها بـ 'ar-SA' لدعم العربية في منصتك
  const startListening = (lang: string = 'en-US') => {
    if (!browserSupportsSpeechRecognition) {
      console.error('🚫 STT not supported in this browser.');
      return;
    }
    SpeechRecognition.startListening({ continuous: false, language: lang });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  const reset = () => {
    resetTranscript();
  };

  return {
    transcript,
    listening,
    startListening,
    stopListening,
    reset,
  };
}