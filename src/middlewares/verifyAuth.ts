import status from "http-status";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";
import { Request, Response, NextFunction } from "express";
import { IUser } from "../modules/user/user.interface";

export const verifyAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.accessToken;

  if (!token) {
    throw new AppError(
      status.UNAUTHORIZED,
      "Unauthorized. No Token Found!",
    );
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    );
    req.user = decoded as IUser;
    next();
  } catch {
    throw new AppError(status.UNAUTHORIZED, "Invalid access token!");
  }
};
