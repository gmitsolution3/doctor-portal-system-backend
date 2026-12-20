import { Schema, Types, model } from "mongoose";
import { TAppointment } from "./appointment.types";

const appointmentSchema = new Schema<TAppointment>(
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
    patientName: { type: String, required: true },
    patientEmail: { type: String, required: true },
    patientPhone: { type: String, required: true },
    patientGender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    patientDateOfBirth: { type: Date, required: true },
    patientProblem: { type: String, required: true },
    consultationFee: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    meeting: {
      meetLink: String,
      eventId: String,
    },
    paymentId: {
      type: Types.ObjectId,
      ref: "Payment",
    },
  },
  { strict: true, timestamps: true, versionKey: false },
);

const Appointment = model<TAppointment>("Appointment", appointmentSchema);

export default Appointment;
