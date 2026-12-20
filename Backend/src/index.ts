import dns from "node:dns";
import { createApp } from "./app.js";
import { initDatabase } from "./config/db.js";
import { env } from "./config/env.js";

// Prefer IPv4 DNS results so cloud hosts without IPv6 (e.g. Render) don't hit ENETUNREACH
dns.setDefaultResultOrder("ipv4first");

async function bootstrap(): Promise<void> {
  try {
    await initDatabase();
  } catch (err) {
    console.warn(
      "[db] Initial database connection failed, continuing with in-memory/local fallback:",
      err instanceof Error ? err.message : err
    );
  }

  const app = createApp();

  app.listen(env.port, () => {
    console.log(`[server] TokenTrim API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("[server] Fatal startup error:", err);
  process.exit(1);
});
