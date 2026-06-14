// modal.tsx
"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGeminiChat, Message } from "@/hooks/useGeminiChat";

type GeminiChatModalProps = {
  trigger: React.ReactNode;
  title: string;
  topics: string[];
  systemPrompt: string;
};

export default function GeminiChatModal({
  trigger,
  title,
  topics,
  systemPrompt,
}: GeminiChatModalProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const { sendMessage, loading, error } = useGeminiChat();
  const basePrompt = useMemo(() => systemPrompt, [systemPrompt]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (loading) return;

    const trimmed = input.trim();
    if (!trimmed) return;

    const newUserMessage: Message = { sender: "user", text: trimmed };
    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");

    const systemMessage: Message = { sender: "system", text: basePrompt };
    const conversationForApi = [
      systemMessage,
      ...[...messages, newUserMessage].slice(-10),
    ];

    const reply = await sendMessage(conversationForApi);

    const aiMessage: Message = {
      sender: "ai",
      text: reply ?? "❌ تعذر الحصول على رد من المساعد الذكي، يرجى المحاولة لاحقاً.",
    };

    setMessages((prev) => [...prev, aiMessage]);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setInput("");
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      {/* h-[85vh] و max-h-[85vh]: تمنع المودال من الانفجار خارج الشاشة
        max-w-5xl: تعطي عرضاً ممتازاً يقارب 1024px ليستوعب العمودين
      */}
      <DialogContent
        className="w-[95vw] max-w-5xl h-[85vh] max-h-[85vh] flex flex-col rounded-xl shadow-2xl border bg-background p-5 overflow-hidden"
        dir="rtl"
      >
        <DialogHeader className="shrink-0 border-b pb-3 mb-2">
          <DialogTitle className="text-right text-xl font-bold text-primary">
            {title}
          </DialogTitle>
        </DialogHeader>

        {/* الحاوية الرئيسية للتقسيم: جنباً إلى جنب في الشاشات الكبيرة، وتحت بعض في الجوال */}
        <div className="flex flex-1 overflow-hidden flex-col md:flex-row gap-4">
          
          {/* العمود الأيمن (لوحة الاستكشاف): يأخذ ثلث المساحة */}
          <div className="w-full md:w-1/3 flex flex-col bg-muted/40 border rounded-xl p-4 overflow-y-auto custom-scrollbar shrink-0">
            <h4 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wide border-b pb-2">
              النقاط والمحاور البحثية:
            </h4>
            <div className="flex flex-col space-y-3">
              {topics.map((topic, idx) => (
                <p key={idx} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="text-primary mt-1 text-sm">•</span>
                  <span>{topic}</span>
                </p>
              ))}
            </div>
          </div>

          {/* العمود الأيسر (منطقة المحادثة): يأخذ ثلثي المساحة */}
          <div className="w-full md:w-2/3 flex flex-col border rounded-xl bg-card overflow-hidden shadow-sm">
            
            {/* سجل الرسائل */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10 custom-scrollbar">
              {messages.length > 0 ? (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl max-w-[85%] whitespace-pre-line text-sm leading-relaxed shadow-sm transition-all ${
                      msg.sender === "user"
                        ? "ml-auto bg-primary text-primary-foreground rounded-br-none"
                        : "mr-auto bg-white text-gray-800 border rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))
              ) : (
                !loading && (
                  <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-sm opacity-70">
                    <p>أهلاً بك! ابدأ الحوار باختيار نقطة من القائمة الجانبية.</p>
                  </div>
                )
              )}

              {loading && (
                <div className="mr-auto bg-white text-muted-foreground border p-3.5 rounded-xl rounded-bl-none text-sm shadow-sm flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce"></span>
                  <span className="mr-2">جاري التحليل...</span>
                </div>
              )}
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center border border-destructive/20 mt-auto">
                  {error}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* حقل الإدخال السفلي (ثابت داخل عمود المحادثة) */}
            <div className="p-3 border-t bg-background shrink-0 flex items-center gap-2">
              <Input
                className="flex-1 py-5 rounded-lg focus-visible:ring-primary text-sm shadow-sm"
                placeholder="اطرح سؤالك هنا..."
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (!loading) handleSend();
                  }
                }}
              />
              <Button 
                className="py-5 px-6 rounded-lg font-bold transition-all"
                onClick={handleSend} 
                disabled={loading || !input.trim()}
              >
                {loading ? "جاري..." : "إرسال"}
              </Button>
            </div>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}