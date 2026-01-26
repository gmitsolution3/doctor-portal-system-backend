// models/Service.model.ts
import mongoose, { Schema, Document } from "mongoose";
import { IDoctorService } from "./doctor-service.interface";

// Sub-schemas
const ServiceImageSchema = new Schema(
  {
    primary: {
      type: String,
      required: [true, "Primary image is required"],
      trim: true,
    },
    banner: {
      type: String,
      trim: true,
    },
    thumbnail: {
      type: String,
      trim: true,
    },
    gallery: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { _id: false },
);

const ServiceFeatureSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Feature title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Feature description is required"],
      trim: true,
    },
    icon: {
      type: String,
      default: "brain",
      trim: true,
    },
  },
  { _id: false },
);

const ServiceProcedureSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Procedure name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Procedure description is required"],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, "Procedure duration is required"],
      trim: true,
    },
    preparation: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const ServiceStatsSchema = new Schema(
  {
    successRate: {
      type: String,
      default: "0",
    },
    patientsTreated: {
      type: String,
      default: "0",
    },
    yearsExperience: {
      type: String,
      default: "0",
    },
    satisfactionRate: {
      type: String,
      default: "0",
    },
    specialists: {
      type: String,
    },
  },
  { _id: false },
);

const ServiceMetaSchema = new Schema(
  {
    keywords: [
      {
        type: String,
        trim: true,
      },
    ],
    seoTitle: {
      type: String,
      trim: true,
    },
    seoDescription: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const ServiceFAQSchema = new Schema(
  {
    question: {
      type: String,
      required: [true, "FAQ question is required"],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, "FAQ answer is required"],
      trim: true,
    },
  },
  { _id: false },
);

const ConsultationInfoSchema = new Schema(
  {
    duration: {
      type: String,
      required: [true, "Consultation duration is required"],
      trim: true,
    },
    preparation: {
      type: String,
      trim: true,
    },
    followUp: {
      type: String,
      required: [true, "Follow-up information is required"],
      trim: true,
    },
    emergencyContact: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

// Main Service Schema
const ServiceSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },

    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must be URL-friendly",
      ],
    },

    description: {
      type: String,
      required: [true, "Service description is required"],
      trim: true,
      maxlength: [200, "Description cannot exceed 200 characters"],
    },

    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [
        150,
        "Short description cannot exceed 150 characters",
      ],
    },

    detailedDescription: {
      type: String,
      required: [true, "Detailed description is required"],
      trim: true,
    },

    icon: {
      type: String,
      required: [true, "icon is are required"],
    },

    images: {
      type: ServiceImageSchema,
      required: [true, "Service images are required"],
    },

    features: [ServiceFeatureSchema],

    conditionsTreated: [
      {
        type: String,
        trim: true,
      },
    ],

    procedures: [ServiceProcedureSchema],

    doctors: [
      {
        type: Schema.Types.ObjectId,
        ref: "Doctor",
      },
    ],

    stats: {
      type: ServiceStatsSchema,
      default: () => ({}),
    },

    meta: {
      type: ServiceMetaSchema,
      default: () => ({}),
    },

    faqs: [ServiceFAQSchema],

    consultationInfo: {
      type: ConsultationInfoSchema,
      required: [true, "Consultation information is required"],
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    order: {
      type: Number,
      default: 0,
      min: [0, "Order cannot be negative"],
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "specialty",
        "department",
        "diagnostic",
        "treatment",
        "surgery",
      ],
      default: "specialty",
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Indexes for better query performance
ServiceSchema.index({ title: 1 });
ServiceSchema.index({ slug: 1 }, { unique: true });
ServiceSchema.index({ isActive: 1, order: 1 });
ServiceSchema.index({ category: 1, isActive: 1 });

// Pre-save middleware to auto-generate meta if not provided
ServiceSchema.pre("save" as any, function (this: IDoctorService) {
  if (!this.meta.seoTitle) {
    this.meta.seoTitle = `${this.title} | Medical Services`;
  }

  if (!this.meta.seoDescription) {
    this.meta.seoDescription = this.shortDescription;
  }

  if (!this.meta.keywords || this.meta.keywords.length === 0) {
    const autoKeywords = [
      this.title.toLowerCase(),
      "medical",
      "healthcare",
      "treatment",
      this.category,
    ];
    this.meta.keywords = [...new Set(autoKeywords)]; // Remove duplicates
  }
});

// Virtual for formatted stats
ServiceSchema.virtual("formattedStats").get(function () {
  return {
    successRate: `${this.stats.successRate}% Success Rate`,
    patientsTreated: `${this.stats.patientsTreated}+ Patients Treated`,
    yearsExperience: `${this.stats.yearsExperience} Years Experience`,
    satisfactionRate: `${this.stats.satisfactionRate}% Satisfaction`,
    specialists: this.stats.specialists
      ? `${this.stats.specialists} Specialists`
      : null,
  };
});

// Static methods
ServiceSchema.statics.findActiveServices = function () {
  return this.find({ isActive: true }).sort({ order: 1 });
};

ServiceSchema.statics.findByCategory = function (category: string) {
  return this.find({ category, isActive: true }).sort({ order: 1 });
};

// Instance methods
ServiceSchema.methods.getRelatedDoctors = async function () {
  return mongoose.model("Doctor").find({
    _id: { $in: this.doctors },
    isActive: true,
  });
};

export interface IServiceModel extends mongoose.Model<IDoctorService> {
  findActiveServices: () => mongoose.Query<
    IDoctorService[],
    IDoctorService
  >;
  findByCategory: (
    category: string,
  ) => mongoose.Query<IDoctorService[], IDoctorService>;
}

const DoctorService = mongoose.model<IDoctorService, IServiceModel>(
  "DoctorService",
  ServiceSchema,
);
export default DoctorService;
