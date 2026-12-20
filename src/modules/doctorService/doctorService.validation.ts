import { z } from "zod";

const serviceImageSchema = z.object({
  primary: z.string().trim().min(1, "Primary image is required"),
  banner: z.string().trim().optional(),
  thumbnail: z.string().trim().optional(),
  gallery: z.array(z.string().trim()).optional(),
});

const serviceFeatureSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  icon: z.string().trim().optional(),
});

const serviceProcedureSchema = z.object({
  name: z.string().trim().min(1),
  description: z.string().trim().min(1),
  duration: z.string().trim().min(1),
  preparation: z.string().trim().optional(),
});

const serviceStatsSchema = z.object({
  successRate: z.string().optional(),
  patientsTreated: z.string().optional(),
  yearsExperience: z.string().optional(),
  satisfactionRate: z.string().optional(),
  specialists: z.string().optional(),
});

const serviceMetaSchema = z.object({
  keywords: z.array(z.string().trim()).optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
});

const serviceFaqSchema = z.object({
  question: z.string().trim().min(1),
  answer: z.string().trim().min(1),
});

const consultationInfoSchema = z.object({
  duration: z.string().trim().min(1),
  preparation: z.string().trim().optional(),
  followUp: z.string().trim().min(1),
  emergencyContact: z.string().trim().optional(),
});

export const createDoctorServiceValidationSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1).max(100),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly"),
    description: z.string().trim().min(1).max(200),
    shortDescription: z.string().trim().min(1).max(150),
    detailedDescription: z.string().trim().min(1),
    icon: z.string().min(1),
    images: serviceImageSchema,
    features: z.array(serviceFeatureSchema).optional(),
    conditionsTreated: z.array(z.string().trim()).optional(),
    procedures: z.array(serviceProcedureSchema).optional(),
    doctors: z.array(z.string()).optional(),
    stats: serviceStatsSchema.optional(),
    meta: serviceMetaSchema.optional(),
    faqs: z.array(serviceFaqSchema).optional(),
    consultationInfo: consultationInfoSchema,
    isActive: z.boolean().optional(),
    order: z.number().min(0).optional(),
    category: z
      .enum(["specialty", "department", "diagnostic", "treatment", "surgery"])
      .optional(),
  }),
});

export const updateDoctorServiceValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Service ID is required"),
  }),
  body: createDoctorServiceValidationSchema.shape.body.partial(),
});

export const idParamValidationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Service ID is required"),
  }),
});
