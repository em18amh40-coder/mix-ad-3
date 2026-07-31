import { processAnalyze } from "../../server/handlers";

export async function onRequestPost(context: { request: Request; env: any }) {
  try {
    const body = await context.request.json();
    const apiKey = context.env?.GEMINI_API_KEY || (typeof process !== "undefined" ? process.env?.GEMINI_API_KEY : undefined);
    const result = await processAnalyze(body, apiKey);
    return new Response(JSON.stringify({ success: true, ...result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/analyze:", error);
    return new Response(JSON.stringify({ success: false, error: error.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
