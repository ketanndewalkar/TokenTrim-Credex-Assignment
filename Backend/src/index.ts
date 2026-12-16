import { createApp } from "./app.js";
import { initDatabase } from "./config/db.js";
import { env } from "./config/env.js";

async function bootstrap(): Promise<void> {
  await initDatabase();
  const app = createApp();

  app.listen(env.port, () => {
    console.log(`[server] TokenTrim API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("[server] Fatal startup error:", err);
  process.exit(1);
});
