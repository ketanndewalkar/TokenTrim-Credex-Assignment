import type { Request, Response } from "express";
import { MODEL_CATALOG } from "../constants/models.js";
import { HTTP_STATUS } from "../constants/statusCode.js";
import { ApiResponse } from "../utils/common/ApiResponse.js";
import asyncHandler from "../utils/common/asyncHandler.js";

export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  res.status(HTTP_STATUS.OK).json(
    new ApiResponse(HTTP_STATUS.OK, "OK", {
      status: "healthy",
      modelCount: MODEL_CATALOG.length,
      timestamp: new Date().toISOString(),
    })
  );
});

export const getModels = asyncHandler(async (_req: Request, res: Response) => {
  res
    .status(HTTP_STATUS.OK)
    .json(new ApiResponse(HTTP_STATUS.OK, "Models fetched", MODEL_CATALOG));
});
