interface ServiceImage {
  primary: string;
  banner: string;
  thumbnail: string;
  gallery: string[];
}

interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}

interface ServiceProcedure {
  name: string;
  description: string;
  duration: string;
  preparation?: string;
}

interface ServiceStats {
  successRate: string;
  patientsTreated: string;
  yearsExperience: string;
  satisfactionRate: string;
  specialists?: string;
}

interface ServiceMeta {
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
}

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ConsultationInfo {
  duration: string;
  preparation?: string;
  followUp: string;
  emergencyContact?: string;
}

// Main Service Interface
export interface IDoctorService {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  detailedDescription: string;

  icon: string;
  images: ServiceImage;
  features: ServiceFeature[];
  conditionsTreated: string[];
  procedures: ServiceProcedure[];
  doctors: string[]; // Array of doctor IDs

  stats: ServiceStats;
  meta: ServiceMeta;
  faqs: ServiceFAQ[];
  consultationInfo: ConsultationInfo;

  isActive: boolean;
  order: number;
  category: string;

  createdAt: Date;
  updatedAt: Date;

  // Virtuals
  formattedStats: {
    successRate: string;
    patientsTreated: string;
    yearsExperience: string;
    satisfactionRate: string;
    specialists: string | null;
  };

  // Instance methods
  getRelatedDoctors: () => Promise<any>;
}
