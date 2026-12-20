import mongoose, { Model, Schema } from "mongoose";
import { TSettings } from "./settings.types";

const GoogleSettingsSchema = new Schema(
  {
    accessToken: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
      required: true,
    },
    expiryDate: {
      type: Number,
      required: true,
    },
    connected: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false },
);

const SettingsSchema = new Schema<TSettings>(
  {
    _id: {
      type: String,
      default: "SYSTEM",
      immutable: true,
    },
    google: {
      type: GoogleSettingsSchema,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Settings: Model<TSettings> =
  mongoose.models.Settings ||
  mongoose.model<TSettings>("Settings", SettingsSchema);

export default Settings;
