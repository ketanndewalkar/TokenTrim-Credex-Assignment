import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { Prisma } from "@prisma/client";
import { getPrisma } from "../../config/db.js";
import type {
  WorkloadCostReport,
  WorkloadLineInput,
} from "../../engine/costEngine.js";

export interface StoredReportRecord {
  slug: string;
  email?: string;
  companyName?: string;
  role?: string;
  spendBand?: string;
  alertOnly: boolean;
  workload: WorkloadLineInput[];
  report: WorkloadCostReport;
  createdAt: string;
}

export interface PublicReportView {
  slug: string;
  workload: WorkloadLineInput[];
  report: WorkloadCostReport;
  createdAt: string;
}

const LOCAL_STORE_PATH = path.resolve(process.cwd(), "data", "reports.json");

// make a short random id for the share url
function generateSlug(): string {
  return crypto.randomBytes(6).toString("base64url");
}

// read from local json file when no postgres db is connected
async function readLocalStore(): Promise<Record<string, StoredReportRecord>> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    return JSON.parse(raw) as Record<string, StoredReportRecord>;
  } catch {
    return {};
  }
}

async function writeLocalStore(
  store: Record<string, StoredReportRecord>
): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export async function saveReport(params: {
  email?: string;
  companyName?: string;
  role?: string;
  spendBand?: string;
  alertOnly: boolean;
  workload: WorkloadLineInput[];
  report: WorkloadCostReport;
}): Promise<StoredReportRecord> {
  const slug = generateSlug();
  const createdAt = new Date().toISOString();

  const record: StoredReportRecord = {
    slug,
    email: params.email || undefined,
    companyName: params.companyName || undefined,
    role: params.role || undefined,
    spendBand: params.spendBand || undefined,
    alertOnly: params.alertOnly,
    workload: params.workload,
    report: params.report,
    createdAt,
  };

  const prisma = getPrisma();
  if (!prisma) {
    const store = await readLocalStore();
    store[slug] = record;
    await writeLocalStore(store);
    return record;
  }

  await prisma.report.create({
    data: {
      slug,
      email: record.email ?? null,
      companyName: record.companyName ?? null,
      role: record.role ?? null,
      spendBand: record.spendBand ?? null,
      alertOnly: record.alertOnly,
      workloadJson: record.workload as unknown as Prisma.InputJsonValue,
      reportJson: record.report as unknown as Prisma.InputJsonValue,
      createdAt: new Date(createdAt),
    },
  });

  return record;
}

export async function getPublicReportBySlug(
  slug: string
): Promise<PublicReportView | null> {
  const prisma = getPrisma();
  if (!prisma) {
    const store = await readLocalStore();
    const found = store[slug];
    if (!found) return null;
    // Strip email, companyName, role, spendBand from public view
    return {
      slug: found.slug,
      workload: found.workload,
      report: found.report,
      createdAt: found.createdAt,
    };
  }

  const row = await prisma.report.findUnique({
    where: { slug },
    select: {
      slug: true,
      workloadJson: true,
      reportJson: true,
      createdAt: true,
    },
  });

  if (!row) return null;

  return {
    slug: row.slug,
    workload: row.workloadJson as unknown as WorkloadLineInput[],
    report: row.reportJson as unknown as WorkloadCostReport,
    createdAt: row.createdAt.toISOString(),
  };
}
