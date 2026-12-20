import { Document, Types } from "mongoose";

export type TAppointmentType = "ONLINE" | "OFFLINE";
export type TAppointmentStatus =
  | "BOOKED"
  | "COMPLETED"
  | "CANCELLED"
  | "PENDING";

export interface TAppointment {
  _id: Types.ObjectId;
  date: string;
  startTime: string;
  endTime: string;
  type: TAppointmentType;
  status: TAppointmentStatus;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientGender: "male" | "female" | "other";
  patientDateOfBirth: Date;
  patientProblem: string;
  consultationFee: number;
  meeting?: {
    meetLink: string;
    eventId: string;
  };
  isPaid?: boolean;
  paymentId?: Types.ObjectId;
}

export type TAppointmentDocument = TAppointment & Document;

export interface TCreateAppointmentPayload {
  date: string;
  startTime: string;
  endTime: string;
  type: TAppointmentType;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientGender: "male" | "female" | "other";
  patientDateOfBirth: Date | string;
  patientProblem: string;
  consultationFee: number;
}
