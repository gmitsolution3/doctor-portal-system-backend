import * as express from "express";
import { IUser } from "../modules/user/user.interface";

declare global {
  namespace Express {
    interface Request {
      user?: IUser; // You can replace 'Record<string, any>' with your specific user type
    }
  }
}
