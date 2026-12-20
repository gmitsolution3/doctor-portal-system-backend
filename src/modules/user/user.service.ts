import bcrypt from "bcrypt";
import httpStatus from "http-status";
import jwt from "jsonwebtoken";
import config from "../../config";
import { AppError } from "../../utils/AppError";
import User from "./user.model";
import { TLoginPayload, TRegisterPayload } from "./user.types";

const registerUser = async (payload: TRegisterPayload) => {
  const { name, email, password } = payload;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError(httpStatus.CONFLICT, "User already exists!");
  }

  const hashedPassword = await bcrypt.hash(password, config.saltRounds);

  const created = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const userObj = created.toObject();
  const { password: _password, ...userWithoutPassword } = userObj;
  return userWithoutPassword;
};

const loginUser = async (payload: TLoginPayload) => {
  const { email, password } = payload;

  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid email provided!");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Invalid password provided!",
    );
  }

  const token = jwt.sign(
    {
      name: user.name,
      email: user.email,
      userId: user._id.toString(),
      role: user.role,
    },
    config.jwtSecret,
    { expiresIn: "7d" },
  );

  const userToSend = await User.findOne({ email }, { password: 0 });

  return { user: userToSend, token };
};

export const userService = {
  registerUser,
  loginUser,
};
