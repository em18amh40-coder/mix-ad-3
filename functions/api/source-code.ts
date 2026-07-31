import { processSourceCode } from "../../server/handlers";

export async function onRequestPost(context: { request: Request }) {
  try {
    const body = await context.request.json();
    const result = processSourceCode(body);
    return new Response(JSON.stringify({ success: true, ...result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/source-code:", error);
    return new Response(JSON.stringify({ success: false, error: error.message || "Failed to generate source bundle." }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
