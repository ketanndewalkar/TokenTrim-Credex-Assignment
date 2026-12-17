import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getPool } from "../../config/db.js";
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

  const pool = getPool();
  if (!pool) {
    const store = await readLocalStore();
    store[slug] = record;
    await writeLocalStore(store);
    return record;
  }

  await pool.query(
    `INSERT INTO reports (slug, email, company_name, role, spend_band, alert_only, workload_json, report_json, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb, $9)`,
    [
      slug,
      record.email ?? null,
      record.companyName ?? null,
      record.role ?? null,
      record.spendBand ?? null,
      record.alertOnly,
      JSON.stringify(record.workload),
      JSON.stringify(record.report),
      createdAt,
    ]
  );

  return record;
}

export async function getPublicReportBySlug(
  slug: string
): Promise<PublicReportView | null> {
  const pool = getPool();
  if (!pool) {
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

  const result = await pool.query<{
    slug: string;
    workload_json: WorkloadLineInput[];
    report_json: WorkloadCostReport;
    created_at: Date;
  }>(
    `SELECT slug, workload_json, report_json, created_at
     FROM reports
     WHERE slug = $1`,
    [slug]
  );

  const row = result.rows[0];
  if (!row) return null;

  return {
    slug: row.slug,
    workload: row.workload_json,
    report: row.report_json,
    createdAt: new Date(row.created_at).toISOString(),
  };
}
