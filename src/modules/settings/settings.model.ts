import mongoose, { Schema, Document, Model } from "mongoose";
import { ISettings } from "./settings.interface";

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
  { _id: false }, // prevents creating a separate _id for google object
);

const SettingsSchema = new Schema(
  {
    _id: {
      type: String,
      default: "SYSTEM",
      immutable: true
    },
    google: {
      type: GoogleSettingsSchema,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Settings: Model<ISettings> =
  mongoose.models.Settings ||
  mongoose.model<ISettings>("Settings", SettingsSchema);

export default Settings;
