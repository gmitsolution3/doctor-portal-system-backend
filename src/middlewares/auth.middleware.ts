import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import config from "../config";
import { TAuthUser } from "../types/express";

export interface AuthenticatedRequest extends Request {
  user?: TAuthUser;
}

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : undefined;
    const token = req.cookies?.accessToken || bearerToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        statusCode: 401,
        message: "Authentication required",
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret) as TAuthUser;
    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      success: false,
      statusCode: 401,
      message: "Invalid access token",
    });
  }
};
