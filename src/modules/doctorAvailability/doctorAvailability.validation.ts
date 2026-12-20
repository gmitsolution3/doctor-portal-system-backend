import { z } from "zod";

const appointmentTypeEnum = z.enum(["ONLINE", "OFFLINE"]);

export const createAvailabilityValidationSchema = z.object({
  body: z.object({
    date: z.string().min(1, "Date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    type: appointmentTypeEnum,
  }),
});

export const createAvailabilityByRangeValidationSchema = z.object({
  body: z.object({
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    daysOfWeek: z.array(z.string()).min(1, "Days of week are required"),
    timeWindows: z
      .array(
        z.object({
          startTime: z.string().min(1),
          endTime: z.string().min(1),
          type: appointmentTypeEnum,
        }),
      )
      .min(1, "At least one time window is required"),
  }),
});

export const availabilityIdParamValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Availability ID is required"),
  }),
});
