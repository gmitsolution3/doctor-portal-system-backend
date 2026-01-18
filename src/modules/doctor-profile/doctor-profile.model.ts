import { Schema, model } from "mongoose";
import { IDoctorProfile } from "./doctor-profile.interface";

export interface IDoctorDocument extends IDoctorProfile, Document {}

// Geolocation Schema
const GeolocationSchema = new Schema(
  {
    lat: {
      type: Number,
      required: [true, "Latitude is required"],
      min: [-90, "Latitude must be between -90 and 90"],
      max: [90, "Latitude must be between -90 and 90"],
    },
    long: {
      type: Number,
      required: [true, "Longitude is required"],
      min: [-180, "Longitude must be between -180 and 180"],
      max: [180, "Longitude must be between -180 and 180"],
    },
  },
  { _id: false },
);

// Location Info Schema
const LocationInfoSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Location title is required"],
      trim: true,
    },
    detail: {
      type: String,
      required: [true, "Location detail is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\S+@\S+\.\S+$/,
        "Please provide a valid email address",
      ],
    },
    phone: {
      type: String,
      trim: true,
      match: [
        /^[0-9\-\+]{9,15}$/,
        "Please provide a valid phone number",
      ],
    },
  },
  { _id: false },
);

// Single Location Schema
const LocationSchema = new Schema(
  {
    geolocation: {
      type: GeolocationSchema,
      required: [true, "Geolocation is required"],
    },
    locationInfo: {
      type: LocationInfoSchema,
      required: [true, "Location information is required"],
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false },
);

const socialProfilesSchema = new Schema(
  {
    facebook: {
      type: String,
      trim: true,
      default: "",
    },
    linkedin: {
      type: String,
      trim: true,
      default: "",
    },
    instagram: {
      type: String,
      trim: true,
      default: "",
    },
    twitter: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false, versionKey: false, timestamps: false },
);

const doctorSchema = new Schema<IDoctorProfile>(
  {
    name: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true,
    },

    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      trim: true,
    },

    qualifications: {
      type: [String],
      required: [true, "Qualifications are required"],
      validate: {
        validator: function (v: string[]) {
          return v.length > 0;
        },
        message: "At least one qualification is required",
      },
    },

    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
    },

    startTime: {
      type: String,
      required: [true, "Start time is required"],
      match: [
        /^(0?[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/,
        "Please provide time in format: HH:MM AM/PM",
      ],
    },

    endTime: {
      type: String,
      required: [true, "End time is required"],
      match: [
        /^(0?[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/,
        "Please provide time in format: HH:MM AM/PM",
      ],
    },

    consultationFee: {
      type: Number,
      required: [true, "Consultation fee is required"],
      min: [0, "Consultation fee cannot be negative"],
    },

    sessionDuration: {
      type: Number,
      required: [true, "Session duration is required"],
      enum: {
        values: [10, 15, 20, 30, 45, 60],
        message:
          "Session duration must be one of: 10, 15, 20, 30, 45, 60 minutes",
      },
    },

    locations: {
      type: [LocationSchema],
      default: [],
      validate: {
        validator: function (v: any[]) {
          // Check if there's at least one location
          if (v.length === 0) return true; // Allow empty initially

          // Check that only one location can be primary
          const primaryLocations = v.filter((loc) => loc.isPrimary);
          return primaryLocations.length <= 1;
        },
        message: "Only one location can be marked as primary",
      },
    },

    socialProfiles: {
      type: socialProfilesSchema,
      default: () => ({}),
    },

    bio: {
      type: String,
      trim: true,
      maxlength: [1000, "Bio cannot exceed 1000 characters"],
      default: "",
    },

    experience: {
      type: Number,
      min: [0, "Experience cannot be negative"],
      default: 0,
    },

    department: {
      type: String,
      trim: true,
      default: "",
    },

    hospital: {
      type: String,
      trim: true,
      default: "",
    },

    contactNumber: {
      type: String,
      trim: true,
      match: [
        /^[0-9\-\+]{9,15}$/,
        "Please provide a valid contact number",
      ],
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\S+@\S+\.\S+$/,
        "Please provide a valid email address",
      ],
    },

    photoUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    versionKey: false,
  },
);

// Virtual field for full name with title
doctorSchema.virtual("fullName").get(function (
  this: IDoctorDocument,
) {
  return this.name.startsWith("Dr. ")
    ? this.name
    : `Dr. ${this.name}`;
});

doctorSchema.index({ specialization: 1 });
doctorSchema.index({ consultationFee: 1 });
doctorSchema.index({
  name: "text",
  specialization: "text",
  qualifications: "text",
});

doctorSchema.pre(
  "save" as any,
  function (this: IDoctorDocument) {
    // Ensure qualifications are unique
    if (this.qualifications) {
      this.qualifications = [...new Set(this.qualifications)];
    }
  },
);

const DoctorProfile = model("DoctorProfile", doctorSchema);

export default DoctorProfile;
