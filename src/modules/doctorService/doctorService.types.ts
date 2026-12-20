import mongoose, { Document } from "mongoose";

export interface TServiceImage {
  primary: string;
  banner?: string;
  thumbnail?: string;
  gallery?: string[];
}

export interface TServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface TServiceProcedure {
  name: string;
  description: string;
  duration: string;
  preparation?: string;
}

export interface TServiceStats {
  successRate?: string;
  patientsTreated?: string;
  yearsExperience?: string;
  satisfactionRate?: string;
  specialists?: string;
}

export interface TServiceMeta {
  keywords?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface TServiceFAQ {
  question: string;
  answer: string;
}

export interface TConsultationInfo {
  duration: string;
  preparation?: string;
  followUp: string;
  emergencyContact?: string;
}

export interface TDoctorService {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  detailedDescription: string;
  icon: string;
  images: TServiceImage;
  features: TServiceFeature[];
  conditionsTreated: string[];
  procedures: TServiceProcedure[];
  doctors: string[];
  stats: TServiceStats;
  meta: TServiceMeta;
  faqs: TServiceFAQ[];
  consultationInfo: TConsultationInfo;
  isActive: boolean;
  order: number;
  category: "specialty" | "department" | "diagnostic" | "treatment" | "surgery";
  createdAt: Date;
  updatedAt: Date;
  formattedStats: {
    successRate: string;
    patientsTreated: string;
    yearsExperience: string;
    satisfactionRate: string;
    specialists: string | null;
  };
  getRelatedDoctors: () => Promise<any>;
}

export type TDoctorServiceDocument = TDoctorService & Document;

export interface TServiceModel extends mongoose.Model<TDoctorService> {
  findActiveServices: () => mongoose.Query<TDoctorService[], TDoctorService>;
  findByCategory: (
    category: string,
  ) => mongoose.Query<TDoctorService[], TDoctorService>;
}
