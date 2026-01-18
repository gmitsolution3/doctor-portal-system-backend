import { Types } from "mongoose";

export type TAppointmentType = "ONLINE" | "OFFLINE";

export interface IDoctorAvailability {
  _id?: Types.ObjectId;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  type: TAppointmentType;
  isActive: boolean;
}

export interface ICreateAvailabilityPayload {
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  type: TAppointmentType;
}

export interface ITimeWindow {
  startTime: string;
  endTime: string;
  type: TAppointmentType;
}

export interface ICreateRangePayload {
  startDate: string;
  endDate: string;
  daysOfWeek: string[];
  timeWindows: ITimeWindow[];
}