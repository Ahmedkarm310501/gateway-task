import { Request, Response } from "express";
import { error } from "../utils/response";

export default function notFound(_req: Request, res: Response) {
  return error(res, "NOT_FOUND", "Route not found", undefined, 404);
}
