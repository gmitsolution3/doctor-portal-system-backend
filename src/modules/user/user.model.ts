import { Schema, model } from "mongoose";
import { TUser } from "./user.types";

const userSchema = new Schema<TUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  {
    strict: true,
    timestamps: true,
    versionKey: false,
  },
);

const User = model<TUser>("User", userSchema);

export default User;
