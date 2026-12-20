import { z } from "zod";

export const createAppointmentValidationSchema = z.object({
  body: z.object({
    date: z.string().min(1, "Date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    type: z.enum(["ONLINE", "OFFLINE"]),
    patientName: z.string().min(1, "Patient name is required"),
    patientEmail: z.string().email("Valid patient email is required"),
    patientPhone: z.string().min(1, "Patient phone is required"),
    patientGender: z.enum(["male", "female", "other"]),
    patientDateOfBirth: z.union([z.string(), z.date()]),
    patientProblem: z.string().min(1, "Patient problem is required"),
    consultationFee: z.number().min(0),
  }),
});

export const updateAppointmentStatusValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Appointment ID is required"),
  }),
  body: z.object({
    status: z.enum(["BOOKED", "COMPLETED", "CANCELLED", "PENDING"]),
  }),
});

export const rescheduleAppointmentValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Appointment ID is required"),
  }),
  body: z.object({
    date: z.string().min(1, "Date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    type: z.enum(["ONLINE", "OFFLINE"]),
  }),
});

export const appointmentIdParamValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Appointment ID is required"),
  }),
});
