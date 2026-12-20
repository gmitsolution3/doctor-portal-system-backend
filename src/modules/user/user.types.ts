import { Document } from "mongoose";

export type TUserRole = "USER" | "ADMIN";

export interface TUser {
  name: string;
  email: string;
  password: string;
  role: TUserRole;
}

export type TUserDocument = TUser & Document;

export interface TRegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface TLoginPayload {
  email: string;
  password: string;
}
