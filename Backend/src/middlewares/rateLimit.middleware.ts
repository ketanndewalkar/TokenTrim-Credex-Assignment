import type { NextFunction, Request, Response } from "express";
import { HTTP_STATUS } from "../constants/statusCode.js";
import ApiError from "../utils/common/ApiError.js";

interface Bucket {
  timestamps: number[];
}

export function createIpRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
}) {
  const buckets = new Map<string, Bucket>();

  return (req: Request, _res: Response, next: NextFunction): void => {
    const ip =
      (req.headers["x-forwarded-for"] as string | undefined)
        ?.split(",")[0]
        ?.trim() ||
      req.ip ||
      "unknown";

    const now = Date.now();
    const cutoff = now - options.windowMs;
    const bucket = buckets.get(ip) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

    if (bucket.timestamps.length >= options.maxRequests) {
      next(new ApiError(HTTP_STATUS.TOO_MANY_REQUESTS, options.message));
      return;
    }

    bucket.timestamps.push(now);
    buckets.set(ip, bucket);
    next();
  };
}
