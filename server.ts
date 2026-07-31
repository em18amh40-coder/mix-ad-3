import { serve } from "@hono/node-server";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { app } from "./server/app";

dotenv.config();

const PORT = 3000;

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    const server = serve(
      {
        fetch: (req) => app.fetch(req),
        port: PORT,
      },
      (info) => {
        console.log(`[HIBR Hono Server] Platform running on http://0.0.0.0:${info.port}`);
      }
    );

    const listeners = server.listeners("request").slice();
    server.removeAllListeners("request");

    server.on("request", (req, res) => {
      const url = req.url || "/";
      if (url.startsWith("/api/")) {
        for (const listener of listeners) {
          (listener as any)(req, res);
        }
      } else {
        vite.middlewares(req as any, res as any);
      }
    });
  } else {
    serve(
      {
        fetch: (req) => app.fetch(req),
        port: PORT,
      },
      (info) => {
        console.log(`[HIBR Production Server] Platform running on http://0.0.0.0:${info.port}`);
      }
    );
  }
}

startServer();
