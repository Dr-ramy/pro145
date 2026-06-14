'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { doorsData } from '@/components/content/3dlearn/data';

// 🏗️ استيراد مكونات Shadcn UI
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// 🎨 استيراد أيقونات Lucide-React الأنيقة
import { AlertTriangle, Rocket, Video, Image as ImageIcon, Globe } from "lucide-react";

interface LearnModalProps {
  doorId: string | null;
  onClose: () => void;
}

export default function Learn3DModal({ doorId, onClose }: LearnModalProps) {
  const router = useRouter();

  // 1. إذا لم يكن هناك اصطدام، لا ترسم شيئاً
  if (!doorId) return null;

  // 2. محاولة جلب بيانات الباب
  const data = doorsData[doorId];

  // 🚨 3. شاشة الطوارئ (باستخدام Shadcn)
  if (!data) {
    return (
      <Dialog open={!!doorId} onOpenChange={(open) => !open && onClose()}>
        <DialogContent dir="rtl" className="sm:max-w-md z-999999 border-red-500 bg-red-50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600 font-bold">
              <AlertTriangle className="w-6 h-6" />
              خطأ في ربط البيانات!
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-2 py-4 text-red-800">
            <p>
              تم الاصطدام بنجاح، لكن المودال لم يجد بيانات للباب المسمى:
              <b className="mx-1 font-mono bg-red-200 px-2 py-1 rounded text-red-900">{doorId}</b>
            </p>
            <p className="text-sm">تأكد أن هذا الاسم مكتوب بالضبط بنفس الحروف في ملف <code>data.ts</code></p>
          </div>
          <DialogFooter>
            <Button variant="destructive" onClick={onClose} className="font-bold">
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  // 🪄 دالة مساعدة لاختيار الأيقونة المناسبة لنوع المحتوى
  const getIcon = () => {
    switch (data.type) {
      case 'video': return <Video className="w-6 h-6 text-indigo-500" />;
      case 'image': return <ImageIcon className="w-6 h-6 text-emerald-500" />;
      case 'iframe': return <Globe className="w-6 h-6 text-blue-500" />;
      default: return null;
    }
  };

  // 4. رسم المودال الأنيق
  return (
    <Dialog open={!!doorId} onOpenChange={(open) => !open && onClose()}>
      {/* 🛡️ استخدام z-[999999] لضمان درع الحماية ضد الـ Canvas */}
      <DialogContent 
        dir="rtl" 
        className="sm:max-w-4xl h-[85vh] flex flex-col p-0 overflow-hidden z-999999 border-none shadow-2xl"
      >
        
        {/* رأس المودال */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b bg-white">
          <DialogTitle className="flex items-center gap-3 text-2xl font-bold text-gray-900">
           {/* {getIcon()}*/}
          {/*  {data.title} */}
          </DialogTitle>
        {/*  <DialogDescription className="text-base text-gray-500 mt-2 font-medium"> */}
           {/* {data.description} */}
        {/*  </DialogDescription> */}
        </DialogHeader>

        {/* منطقة المحتوى (تتمدد لتأخذ المساحة المتبقية) */}
        <div className="flex-1 w-full bg-slate-50 p-6 overflow-hidden flex items-center justify-center">
          <div className="w-full h-full relative rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-white">
            
            {data.type === 'video' && (
              <iframe
                className="w-full h-full"
                src={data.url}
                title={data.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}

            {data.type === 'image' && (
              <Image
                src={data.url}
                alt={data.title}
                fill
                className="object-contain p-2"
              />
            )}

            {data.type === 'iframe' && (
              <iframe
                className="w-full h-full"
                src={data.url}
                title={data.title}
                frameBorder="0"
              />
            )}
            
          </div>
        </div>

        {/* 
        <DialogFooter className="px-6 py-4 bg-white border-t sm:justify-start">
          <Button  size="lg"  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white gap-2 font-bold text-lg shadow-lg shadow-indigo-200 transition-transform active:scale-95"  onClick={() => router.push(data.redirectUrl)}>
           {data.buttonText}  <Rocket className="w-5 h-5" /> 
          </Button>
        </DialogFooter>
         */}
      </DialogContent>
    </Dialog>
  );
}