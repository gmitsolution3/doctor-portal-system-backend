import { Schema, model, Types } from "mongoose";

const paymentSchema = new Schema(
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
  { timestamps: true },
);

const Payment = model("Payment", paymentSchema);

export default Payment;
