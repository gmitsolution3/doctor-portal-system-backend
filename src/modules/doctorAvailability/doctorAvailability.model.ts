import { Schema, model } from "mongoose";
import { TDoctorAvailability } from "./doctorAvailability.types";

const doctorAvailabilitySchema = new Schema<TDoctorAvailability>(
  {
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    type: {
      type: String,
      enum: ["ONLINE", "OFFLINE"],
      required: true,
    },
    isActive: { type: Boolean, default: true },
  },
  { strict: true, timestamps: true, versionKey: false },
);

const DoctorAvailability = model<TDoctorAvailability>(
  "DoctorAvailability",
  doctorAvailabilitySchema,
);

export default DoctorAvailability;
