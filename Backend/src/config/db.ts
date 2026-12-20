import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { env } from "./env.js";

let prisma: PrismaClient | null = null;

export function getPrisma(): PrismaClient | null {
  if (!env.databaseUrl) {
    return null;
  }
  if (!prisma) {
    const adapter = new PrismaPg({
      connectionString: env.databaseUrl,
      ssl:
        env.nodeEnv === "production" ? { rejectUnauthorized: false } : undefined,
    });
    prisma = new PrismaClient({ adapter });
  }
  return prisma;
}

export async function initDatabase(): Promise<void> {
  const client = getPrisma();
  if (!client) {
    console.log(
      "[db] DATABASE_URL not set — using local file-backed store (Backend/data/reports.json)"
    );
    return;
  }

  await client.$connect();
  console.log("[db] Prisma connected to PostgreSQL");
}
