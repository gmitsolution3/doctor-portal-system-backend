import { catchAsync } from "../../utils/catchAsync";
import * as userService from "./user.service";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";

export const registerUser = catchAsync(async (req, res) => {
  const payload = req.body;

  const user = await userService.registerUser(payload);

  sendResponse(res, {
    statusCode: status.CREATED,
    status: status[status.CREATED],
    message: "Registration successfull. Login to continue.",
    data: user,
  });
});

export const loginUser = catchAsync(async (req, res) => {
  const payload = req.body;

  const token = await userService.loginUser(payload);

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || false, // true in production
    sameSite: "lax",
  });

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Login successfull.",
  });
});
