// app/api/gemini/route.ts
import { NextResponse } from "next/server";

// يفضل استخدام 1.5 لأنه الإصدار المستقر الذي يدعم تعليمات النظام (System Instructions) بقوة
const DEFAULT_MODEL = "gemini-1.5-flash";

// 🏗️ التعديل المعماري 1: تعريف شكل البيانات (Interface) لتجنب استخدام any
interface GeminiPayload {
  contents: unknown; // نستخدم unknown بدلاً من any لحماية الكود
  system_instruction?: {
    parts: { text: string }[];
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { contents, systemInstruction } = body;

    console.log("📨 Incoming contents length:", contents?.length);

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.error("❌ GEMINI_API_KEY is missing");
      return NextResponse.json(
        { error: "Missing API key" },
        { status: 500 }
      );
    }

    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

    console.log("🤖 Gemini model:", model);

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

    // 🏗️ التعديل المعماري 2: استخدام الواجهة التي أنشأناها بدلاً من any
    const payload: GeminiPayload = { contents };

    // إذا استلمنا تعليمات نظام (System Prompt) نقوم بحقنها وفقاً لتوثيق Gemini API
    if (systemInstruction) {
      payload.system_instruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("🚨 Gemini API ERROR");
      console.error("Status:", response.status);
      console.error("Response body:", JSON.stringify(data, null, 2));

      return NextResponse.json(
        {
          error: "Gemini request failed",
          status: response.status,
          geminiError: data,
          modelUsed: model,
        },
        { status: response.status }
      );
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;

    console.log("✅ Gemini response OK");

    return NextResponse.json({ text });
  } catch (err: unknown) {
    let message = "Unknown error";

    if (err instanceof Error) {
      message = err.message;
    } else if (typeof err === "string") {
      message = err;
    }

    console.error("🔥 Server crash:", message);

    return NextResponse.json(
      { error: "Server exception", message },
      { status: 500 }
    );
  }
}