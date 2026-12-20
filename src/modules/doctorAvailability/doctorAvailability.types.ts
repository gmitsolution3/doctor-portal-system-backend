import { Document, Types } from "mongoose";

export type TAppointmentType = "ONLINE" | "OFFLINE";

export interface TDoctorAvailability {
  _id?: Types.ObjectId;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  type: TAppointmentType;
  isActive: boolean;
}

export type TDoctorAvailabilityDocument = TDoctorAvailability & Document;

export interface TCreateAvailabilityPayload {
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  type: TAppointmentType;
}

export interface TTimeWindow {
  startTime: string;
  endTime: string;
  type: TAppointmentType;
}

export interface TCreateRangePayload {
  startDate: string;
  endDate: string;
  daysOfWeek: string[];
  timeWindows: TTimeWindow[];
}
