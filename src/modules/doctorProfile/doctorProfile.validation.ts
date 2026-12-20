import { z } from "zod";

const timeRegex = /^(0?[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/;

const geolocationSchema = z.object({
  lat: z.number().min(-90).max(90),
  long: z.number().min(-180).max(180),
});

const locationInfoSchema = z.object({
  title: z.string().trim().min(1),
  detail: z.string().trim().min(1),
  email: z.string().trim().email().optional(),
  phone: z.string().trim().optional(),
});

const locationSchema = z.object({
  geolocation: geolocationSchema,
  locationInfo: locationInfoSchema,
  isPrimary: z.boolean().optional(),
});

const socialProfilesSchema = z.object({
  facebook: z.string().trim().optional(),
  linkedin: z.string().trim().optional(),
  instagram: z.string().trim().optional(),
  twitter: z.string().trim().optional(),
});

export const createDoctorProfileValidationSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Doctor name is required"),
    specialization: z.string().trim().min(1, "Specialization is required"),
    qualifications: z
      .array(z.string().trim().min(1))
      .min(1, "At least one qualification is required"),
    designation: z.string().trim().min(1, "Designation is required"),
    startTime: z.string().regex(timeRegex, "Format must be HH:MM AM/PM"),
    endTime: z.string().regex(timeRegex, "Format must be HH:MM AM/PM"),
    consultationFee: z.number().min(0),
    sessionDuration: z
      .number()
      .refine((v) => [10, 15, 20, 30, 45, 60].includes(v), {
        message: "Session duration must be 10, 15, 20, 30, 45, or 60 minutes",
      }),
    locations: z.array(locationSchema).optional(),
    socialProfiles: socialProfilesSchema.optional(),
    bio: z.string().trim().max(1000).optional(),
    experience: z.number().min(0).optional(),
    department: z.string().trim().optional(),
    hospital: z.string().trim().optional(),
    contactNumber: z.string().trim().optional(),
    email: z.string().trim().email().optional(),
    photoUrl: z.string().trim().optional(),
  }),
});

export const updateDoctorProfileValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Doctor profile ID is required"),
  }),
  body: createDoctorProfileValidationSchema.shape.body.partial(),
});

export const deleteDoctorProfileValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Doctor profile ID is required"),
  }),
});
