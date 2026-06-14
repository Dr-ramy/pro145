// app/api/tts/route.ts
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const text = searchParams.get('text');
    const lang = searchParams.get('lang') || 'ar';
    // نستقبل الجنس لكي لا يحدث خطأ مع واجهة النظام، لكننا سنعتمد محركاً أكثر استقراراً
    // const gender = searchParams.get('gender'); 

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    // 🏗️ العودة لمحرك (Google Translate TTS) الجبار لأنه الأسرع والأكثر استقراراً ولا ينهار
    const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(text)}`;

    const response = await fetch(googleTtsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      console.error(`🚨 Google TTS Error: ${response.status}`);
      return NextResponse.json({ error: 'Google TTS failed' }, { status: response.status });
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        // 🛑 التعديل السحري: منع الكاش لتنظيف الأخطاء القديمة التي علقت في متصفحك
        'Cache-Control': 'no-store', 
      },
    });
  } catch (error) {
    console.error("🔥 TTS Proxy Server Crash:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}