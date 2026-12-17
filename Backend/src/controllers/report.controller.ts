import type { Request, Response } from "express";
import { env } from "../config/env.js";
import { HTTP_STATUS } from "../constants/statusCode.js";
import { analyzeWorkloadCost } from "../engine/costEngine.js";
import ApiError from "../utils/common/ApiError.js";
import { ApiResponse } from "../utils/common/ApiResponse.js";
import asyncHandler from "../utils/common/asyncHandler.js";
import {
  createReportSchema,
  workloadAnalyzeSchema,
} from "../utils/common/zodSchemas.js";
import { sendReportEmail } from "../utils/services/email.service.js";
import { renderReportOgSvg } from "../utils/services/og.service.js";
import {
  getPublicReportBySlug,
  saveReport,
} from "../utils/services/report.service.js";

// just run the cost math without saving anything to db
export const analyzeWorkload = asyncHandler(
  async (req: Request, res: Response) => {
    const { lines } = workloadAnalyzeSchema.parse(req.body);
    const report = analyzeWorkloadCost(lines);

    res
      .status(HTTP_STATUS.OK)
      .json(new ApiResponse(HTTP_STATUS.OK, "Cost report calculated", report));
  }
);

// save the report + lead details and email the link if they gave an email
export const createAndSaveReport = asyncHandler(
  async (req: Request, res: Response) => {
    const payload = createReportSchema.parse(req.body);
    const report = analyzeWorkloadCost(payload.lines);

    const saved = await saveReport({
      email: payload.email || undefined,
      companyName: payload.companyName || undefined,
      role: payload.role || undefined,
      spendBand: payload.spendBand || undefined,
      alertOnly: payload.alertOnly,
      workload: payload.lines,
      report,
    });

    const publicUrl = `${env.publicAppUrl.replace(/\/+$/, "")}/r/${saved.slug}`;
    let emailStatus: { sent: boolean; mode: string } | null = null;

    if (payload.email) {
      emailStatus = await sendReportEmail({
        to: payload.email,
        reportUrl: publicUrl,
        monthlySavings: report.totalMonthlySavings,
        annualSavings: report.totalAnnualSavings,
        alertOnly: payload.alertOnly,
      });
    }

    res.status(HTTP_STATUS.CREATED).json(
      new ApiResponse(HTTP_STATUS.CREATED, "Report saved", {
        slug: saved.slug,
        publicUrl,
        emailStatus,
        report,
      })
    );
  }
);

export const getPublicReport = asyncHandler(
  async (req: Request, res: Response) => {
    const slug = String(req.params.slug ?? "").trim();
    if (!slug) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, "Report slug is required");
    }

    const reportView = await getPublicReportBySlug(slug);
    if (!reportView) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Report not found");
    }

    res
      .status(HTTP_STATUS.OK)
      .json(new ApiResponse(HTTP_STATUS.OK, "Report fetched", reportView));
  }
);

export const getReportOgImage = asyncHandler(
  async (req: Request, res: Response) => {
    const slug = String(req.params.slug ?? "").trim();
    const reportView = await getPublicReportBySlug(slug);
    if (!reportView) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Report not found");
    }

    const svg = renderReportOgSvg(reportView);
    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.status(HTTP_STATUS.OK).send(svg);
  }
);
