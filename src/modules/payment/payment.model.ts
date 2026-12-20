import { Schema, Types, model } from "mongoose";
import { TPayment } from "./payment.types";

const paymentSchema = new Schema<TPayment>(
  {
    paymentID: { type: String, required: true },
    trxID: { type: String, required: true, default: "xxx..xxx..xxx" },
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED", "REFUNDED"],
      default: "PENDING",
    },
    appointmentId: {
      type: Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
  },
  { timestamps: true, versionKey: false },
);

const Payment = model<TPayment>("Payment", paymentSchema);

export default Payment;
