// hooks/useGeminiChat.ts
"use client";

import { useState } from "react";
import axios from "axios";

export type Message = {
  sender: "user" | "ai" | "system";
  text: string;
};

const convertMessagesToGeminiFormat = (messages: Message[]) =>
  messages
    // نستبعد رسائل النظام هنا لأننا سنرسلها كـ System Instruction مستقل
    .filter((m) => m.sender !== "system")
    .map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

export function useGeminiChat() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (conversation: Message[]): Promise<string | null> => {
    if (loading) return null; // يمنع double send

    setLoading(true);
    setError("");

    try {
      // 1. استخراج الـ System Prompt (لضمان تقمص الذكاء الاصطناعي لدوره كخبير)
      const systemMessage = conversation.find(m => m.sender === "system");
      const systemInstruction = systemMessage ? systemMessage.text : undefined;

      // 2. اقتطاع آخر 10 رسائل لترشيد الاستهلاك
      const sliced = conversation.filter(m => m.sender !== "system").slice(-10);
      const contents = convertMessagesToGeminiFormat(sliced);

      // 3. إرسال المحتوى + تعليمات النظام إلى الخادم
      const response = await axios.post("/api/gemini", { 
        contents,
        systemInstruction 
      });

      return response.data?.text ?? null;
    } catch (err: unknown) {
      console.error("❌ useGeminiChat error");

      if (axios.isAxiosError(err)) {
        console.error("Status:", err.response?.status);
        console.error("Response data:", err.response?.data);
        console.error("Message:", err.message);
      } else if (err instanceof Error) {
        console.error("Error message:", err.message);
      }

      setError("⚠️ تعذر الاتصال بالمساعد الذكي. تأكد من اتصالك أو جرب مرة أخرى.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading, error };
}