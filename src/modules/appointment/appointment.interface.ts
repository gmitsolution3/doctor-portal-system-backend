import { Types } from "mongoose";

export type TAppointmentType = "ONLINE" | "OFFLINE";

export interface IAppointment {
  _id: Types.ObjectId;
  date: string;
  startTime: string;
  endTime: string;
  type: TAppointmentType;
  status: "BOOKED" | "COMPLETED" | "CANCELLED" | "PENDING";
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientGender: "male" | "female" | "other";
  patientDateOfBirth: Date;
  patientProblem: string;
  consultationFee?: number;
  meeting?: {
    meetLink: string;
    eventId: string;
  };
  isPaid?: boolean;
  paymentId: Types.ObjectId;
}

export interface IAppointmentPayload {
  date: string;
  startTime: string;
  endTime: string;
  type: TAppointmentType;
  patientName: string;
  patientPhone: string;
}
