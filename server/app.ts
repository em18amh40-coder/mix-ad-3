import { Hono } from "hono";
import { cors } from "hono/cors";
import { processAnalyze, processSourceCode, processDownloadZip } from "./handlers";

export const app = new Hono<{ Bindings: { GEMINI_API_KEY?: string } }>();

app.use("*", cors());

// API Endpoint to analyze media or generate from text description
app.post("/api/analyze", async (c) => {
  try {
    const body = await c.req.json();
    const apiKey = c.env?.GEMINI_API_KEY || (typeof process !== "undefined" ? process.env?.GEMINI_API_KEY : undefined);
    const result = await processAnalyze(body, apiKey);
    return c.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Error in /api/analyze:", error);
    return c.json({ success: false, error: error.message || "Internal server error" }, 500);
  }
});

// Endpoint to generate source code bundle
app.post("/api/source-code", async (c) => {
  try {
    const body = await c.req.json();
    const result = processSourceCode(body);
    return c.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Error generating source code files:", error);
    return c.json({ success: false, error: error.message || "Failed to generate source bundle." }, 500);
  }
});

// Endpoint to download the full platform source code as a ZIP file
app.get("/api/download-platform-zip", async (c) => {
  try {
    const buffer = await processDownloadZip();
    return c.body(buffer, 200, {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="hyper-motion-platform-2026.zip"',
      "Content-Length": buffer.byteLength.toString(),
    });
  } catch (error: any) {
    console.error("Error creating ZIP archive of platform:", error);
    return c.json({ success: false, error: "Failed to create ZIP archive: " + error.message }, 500);
  }
});
