'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

// 🏗️ استيراد مكون الزر من Shadcn
import { Button } from "@/components/ui/button";

// 🎨 استيراد الأيقونات الأنيقة
import { Menu, X, Bot, MonitorPlay } from "lucide-react";

export default function NavMenu() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      dir="rtl" 
      className="fixed top-5 left-5 z-50 flex flex-col gap-3"
    >
      {/* 🍔 الزر الرئيسي لفتح/إغلاق القائمة */}
      <Button
        size="lg"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 font-bold flex items-center justify-between gap-3 px-5 py-6 rounded-xl transition-all duration-200 w-auto min-w-40"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        <span className="text-base">{isOpen ? 'إغلاق' : 'منصات التعلم'}</span>
      </Button>

      {/* 📜 أزرار التنقل */}
      {isOpen && (
        <div className="flex flex-col gap-2 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
          
          <Button
            variant="outline"
            onClick={() => {
              console.log("انتقال إلى منصة AI");
              router.push('/uxai');
            }}
            className="w-full sm:w-45 h-12 justify-between bg-white hover:bg-slate-50 text-slate-800 border-y border-l border-r-4 border-r-indigo-600 shadow-md font-bold rounded-lg transition-transform hover:scale-105"
          >
            <span className="text-sm">منصة تعلم AI</span>
            <Bot className="w-5 h-5 text-indigo-600" />
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              console.log("انتقال إلى منصة 2D");
              router.push('/content');
            }}
            className="w-full sm:w-45 h-12 justify-between bg-white hover:bg-slate-50 text-slate-800 border-y border-l border-r-4 border-r-red-500 shadow-md font-bold rounded-lg transition-transform hover:scale-105"
          >
            <span className="text-sm">منصة 2D</span>
            <MonitorPlay className="w-5 h-5 text-red-500" />
          </Button>

        </div>
      )}
    </div>
  );
}