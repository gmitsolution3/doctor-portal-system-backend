import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import status from "http-status";

export const authorize =
  (...roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!roles.includes(req?.user?.role as string)) {
      throw new AppError(status.FORBIDDEN, "Forbidden Access!");
    }
    next();
  };
