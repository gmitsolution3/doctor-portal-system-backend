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

  const user = await userService.loginUser(payload); 

  // res.cookie("accessToken", user.token, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production", 
  //   sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  //   maxAge: 7 * 24 * 60 * 60 * 1000, 
  //   path: "/",
  // });

  res.cookie("accessToken", user.token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
  });

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Login successfull.",
    data: user,
  });
});

export const userSession = catchAsync(async (req, res) => {
  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "User session fetch successful.",
    data: req.user,
  });
});

export const logoutUser = catchAsync(async (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
  });

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Logout successfull.",
  });
});
