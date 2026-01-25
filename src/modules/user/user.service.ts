import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./user.model";
import { IRegisterPayload, ILoginPayload } from "./user.interface";
import { AppError } from "../../utils/AppError";
import status from "http-status";

export const registerUser = async (payload: IRegisterPayload) => {
  const { name, email, password } = payload;

  const user = await User.findOne({ email });
  if (user) {
    throw new AppError(status.CONFLICT, "User already exist!");
  }

  const saltRound = process.env.SALT_ROUND as string;
  console.log(saltRound);

  const hashedPassword = await bcrypt.hash(
    password,
    parseInt(saltRound),
  );

  return await User.create({
    name,
    email,
    password: hashedPassword,
  });
};

export const loginUser = async (payload: ILoginPayload) => {
  const { email, password } = payload;

  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError(status.NOT_FOUND, "Invalid email Provided!");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError(
      status.UNAUTHORIZED,
      "Invalid password Provided!",
    );
  }

  const token = jwt.sign(
    {
      name: user.name,
      email: user.email,
      userId: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" },
  );

  const userToSend = await User.findOne({ email }, { password: 0 });

  return { user: userToSend, token };
};
