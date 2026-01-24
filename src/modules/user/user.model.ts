import { IUser } from "./user.interface";
import { Schema, model } from "mongoose";

const userSchema = new Schema<IUser>(
  {
    name: String,
    email: { type: String, unique: true },
    password: String, // hashed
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

const User = model("User", userSchema);

export default User;
