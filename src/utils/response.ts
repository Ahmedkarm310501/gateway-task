import { Response } from "express";

export function success(
  res: Response,
  data: any,
  message?: string,
  status = 200
) {
  return res.status(status).json({
    success: true,
    message: message || undefined,
    data,
  });
}

export function error(
  res: Response,
  code: string,
  message: string,
  details?: any,
  status = 400
) {
  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      details,
    },
  });
}
