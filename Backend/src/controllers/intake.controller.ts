import type { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/statusCode.js";
import { ApiResponse } from "../utils/common/ApiResponse.js";
import asyncHandler from "../utils/common/asyncHandler.js";
import { plainEnglishIntakeRequestSchema } from "../utils/common/zodSchemas.js";
import { parsePlainEnglishWorkload } from "../utils/services/intake.service.js";

export const parseIntake = asyncHandler(async (req: Request, res: Response) => {
  const { description } = plainEnglishIntakeRequestSchema.parse(req.body);
  const result = await parsePlainEnglishWorkload(description);

  res
    .status(HTTP_STATUS.OK)
    .json(new ApiResponse(HTTP_STATUS.OK, "Intake processed", result));
});
