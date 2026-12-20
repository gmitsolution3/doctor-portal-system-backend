import { Document, Types } from "mongoose";

export type TPaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface TPayment {
  paymentID: string;
  trxID: string;
  amount: number;
  status: TPaymentStatus;
  appointmentId: Types.ObjectId;
}

export type TPaymentDocument = TPayment & Document;

export interface TCreatePaymentPayload {
  amount: number;
  appointmentId: string;
}

export interface TExecutePaymentPayload {
  paymentID: string;
}
