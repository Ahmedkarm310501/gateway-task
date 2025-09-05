import { NextFunction, Request, Response } from "express";
import {
  AppError,
  InternalServerError,
  ValidationError,
  BadRequestError,
} from "../utils/errors";
import logger from "../utils/logger";
import { error as errorResponse } from "../utils/response";

export default function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  let handledError: AppError;

  if (err instanceof AppError) {
    handledError = err;
  }
  // Handle class-validator errors
  else if (Array.isArray(err) && err[0]?.constraints) {
    handledError = new ValidationError("Validation failed", err);
  }
  // Fallback for unexpected errors
  else {
    handledError = new InternalServerError();
    logger.error(err);
  }

  // log 5xx separately
  if (handledError.status >= 500) {
    logger.error(handledError.message, { details: handledError.details });
  }

  return errorResponse(
    res,
    handledError.code,
    handledError.message,
    handledError.details,
    handledError.status
  );
}
