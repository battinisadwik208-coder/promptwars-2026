import { NextResponse } from "next/server";

// Server-side route. The API key stays in an environment variable and is never sent to the browser.
const MODEL = process.env.LLM_MODEL || "gemini-2.5-flash";

export async function POST(req) {
  const { input } = await req.json();
  if (!input || typeof input !== "string") {
    return NextResponse.json({ error: "Missing input" }, { status: 400 });
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not set" }, { status: 500 });
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: input }] }] }),
  });
  const data = await res.json();
  if (!res.ok) {
    return NextResponse.json({ error: data?.error?.message || "LLM request failed" }, { status: 502 });
  }
  const output = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
  return NextResponse.json({ output });
}
