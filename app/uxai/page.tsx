// page.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import GeminiChatModal from "./modal";
import { cardsData } from "./data";

export default function EdTechHubPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col antialiased select-none" dir="rtl">
      
      {/* الشريط العلوي الثابت مع روابط Next.js */}
      <header className="w-full border-b bg-card px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent hidden sm:block">
            منصة تعلم AI
          </h1>
        </div>

        {/* أزرار التوجيه باستخدام <Link> حسب متطلباتك */}
        <div className="flex items-center gap-3 text-sm font-medium text-gray-800">
          <Link
            href="/content"
            className="flex items-center gap-2 bg-red-200 hover:bg-gray-300 px-3 py-2 rounded transition-colors"
          >
            <span>منصة 2D</span>
          </Link>
          <Link
            href="/scenes"
            className="flex items-center gap-2 bg-blue-200 hover:bg-gray-300 px-3 py-2 rounded transition-colors"
          >
            <span>منصة 3D</span>
          </Link>
        </div>
      </header>

      {/* منطقة محتوى الصفحة: شبكة البطاقات */}
      <main className="flex-1 p-6 max-w-400 mx-auto w-full">
        <div className="space-y-6">
          <div className="flex flex-col space-y-1 text-right">
            <p className="text-muted-foreground text-sm">اضغط على زر بدء الحوار للتحاور مع المساعد الذكي المخصص لكل درس.</p>
          </div>

          {/* شبكة برمجية تتوزع تلقائياً إلى 18 بطاقة متجاوبة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">
            {cardsData.map((card) => (
              <div
                key={card.id}
                className="group relative h-80 rounded-2xl overflow-hidden border bg-card shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-end"
              >
                {/* حاوية الصور بالتحميل الكسول */}
                <div className="absolute inset-0 z-0 bg-linear-to-t from-black/95 via-black/60 to-transparent">
                  <Image
                    src={card.bgImage}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover opacity-40 mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* واجهة البطاقة */}
                <div className="relative z-10 w-full flex flex-col space-y-3.5 p-4 text-right">
                  <h3 className="text-md font-bold text-white leading-snug line-clamp-2 min-h-11 drop-shadow-md">
                    {card.title}
                  </h3>

                  {/* المودال التفاعلي */}
                  <GeminiChatModal
                    title={card.modalTitle}
                    topics={card.modalTopics}
                    systemPrompt={card.systemPrompt}
                    trigger={
                      <Button className="w-full bg-white/10 hover:bg-primary backdrop-blur-sm text-white hover:text-primary-foreground font-semibold py-2 rounded-xl text-xs transition-all duration-300 border border-white/10 hover:border-transparent shadow-lg">
                        بدء التعلم الاستكشافي
                      </Button>
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}