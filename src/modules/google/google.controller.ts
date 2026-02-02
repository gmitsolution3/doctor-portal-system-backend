import * as googleService from "./google.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AppError } from "./../../utils/AppError";

export const connectGoogleAccount = catchAsync(async (_req, res) => {
  const url = await googleService.connectGoogleAccount();

  res.redirect(url);
});

export const googleCallback = catchAsync(async (req, res) => {
  const code = req.query.code as string;

  const result = await googleService.googleCallback(code);

  console.log(result);

  res.send("Google connected successfully. You can close this tab.");
});

export const checkGoogleAccountStatus = catchAsync(
  async (_req, res) => {
    const settings = await googleService.checkGoogleAccountStatus();

    sendResponse(res, {
      statusCode: 200,
      status: "ok",
      data: settings,
    });
  },
);
