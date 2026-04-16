import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../../../shared/errors/AppError";
import { logger } from "../../../shared/logger/logger";

export const errorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const requestId = req.id;

  if (err instanceof ZodError) {
    return res.status(400).json({
      code: "VALIDATION_ERROR",
      message: "Invalid input",
      details: err.flatten(),
      requestId,
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      details: err.details,
      requestId,
    });
  }

  logger.error({ err, requestId }, "Unhandled error");
  return res.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Unexpected internal error",
    requestId,
  });
};
