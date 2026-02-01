import { Schema, model, Types } from "mongoose";
import { IAppointment } from "./appointment.interface";

const appointmentSchema = new Schema<IAppointment>(
  {
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    type: {
      type: String,
      enum: ["ONLINE", "OFFLINE"],
      required: true,
    },
    status: {
      type: String,
      enum: ["BOOKED", "COMPLETED", "CANCELLED", "PENDING"],
      default: "PENDING",
    },
    patientName: {
      type: String,
      required: true,
    },
    patientEmail: {
      type: String,
      required: true,
    },
    patientPhone: {
      type: String,
      required: true,
    },
    patientGender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    patientDateOfBirth: {
      type: Date,
      required: true,
    },
    patientProblem: {
      type: String,
      required: true,
    },
    consultationFee: {
      type: Number,
      required: true,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    consultationZoomLink: {
      type: String,
      required: false,
    },
    paymentId: {
      type: Types.ObjectId,
      ref: "Payment"
    }
  },
  { strict: true, timestamps: true, versionKey: false },
);

const Appointment = model("Appointment", appointmentSchema);
export default Appointment;
