import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { googleService } from "./google.service";

const connectGoogleAccount = catchAsync(async (_req: Request, res: Response) => {
  const url = await googleService.connectGoogleAccount();
  res.redirect(url);
});

const googleCallback = catchAsync(async (req: Request, res: Response) => {
  const code = req.query.code as string;
  await googleService.googleCallback(code);
  res.send("Google connected successfully. You can close this tab.");
});

const checkGoogleAccountStatus = catchAsync(
  async (_req: Request, res: Response) => {
    const settings = await googleService.checkGoogleAccountStatus();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Google account status fetched successfully.",
      data: settings,
    });
  },
);

export const googleController = {
  connectGoogleAccount,
  googleCallback,
  checkGoogleAccountStatus,
};
