import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { NextFunction, Request, Response } from "express";
import { ValidationError } from "../utils/errors";

export function validateBody<T extends object>(dto: new () => T) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    const instance = plainToInstance(dto, req.body);
    const errors = await validate(instance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length) {
      const details = errors.map((e) => ({
        property: e.property,
        constraints: e.constraints,
      }));
      return next(new ValidationError("Validation failed", details));
    }

    req.body = instance;
    next();
  };
}
