import { z } from "zod";

export const createPaymentValidationSchema = z.object({
  body: z.object({
    amount: z.number().positive("Amount must be positive"),
    appointmentId: z.string().min(1, "Appointment ID is required"),
  }),
});

export const executePaymentValidationSchema = z.object({
  body: z.object({
    paymentID: z.string().min(1, "Payment ID is required"),
  }),
});

export const paymentIdParamValidationSchema = z.object({
  params: z.object({
    paymentID: z.string().min(1, "Payment ID is required"),
  }),
});
