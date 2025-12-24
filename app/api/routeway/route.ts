import { NextResponse } from "next/server";
import style from "styled-jsx/style";
import OpenAI from "openai";

const routewayApiKey = process.env.ROUTEWAY_API_KEY;
const routewayBaseUrl = process.env.ROUTEWAY_BASE_URL || "https://api.routeway.ai/v1";

if (!routewayApiKey) {
  console.warn("ROUTEWAY_API_KEY is not set");
}

const openai = new OpenAI({
  apiKey: routewayApiKey || "dummy",
  baseURL: routewayBaseUrl,
});

export async function POST(req: Request) {
  if (!routewayApiKey) {
     // Return a mock response if no key is configured, to prevent app crash and allow UI testing
     return NextResponse.json({ 
       choices: [{ message: { content: "I am Routeway AI. Please configure my API Key in .env.local to chat with me!" } }] 
     });
  }

  try {
    const { messages } = await req.json();

    const completion = await openai.chat.completions.create({
      model: "rw-gpt-4o-mini", // Use a valid Routeway model or "gpt-3.5-turbo" if supported
      messages: messages,
    });

    return NextResponse.json(completion);
  } catch (error: any) {
    console.error("Routeway API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
