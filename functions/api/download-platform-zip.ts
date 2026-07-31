import { processDownloadZip } from "../../server/handlers";

export async function onRequestGet() {
  try {
    const buffer = await processDownloadZip();
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="hyper-motion-platform-2026.zip"',
        "Content-Length": buffer.byteLength.toString()
      }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/download-platform-zip:", error);
    return new Response(JSON.stringify({ success: false, error: "Failed to create ZIP archive: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
