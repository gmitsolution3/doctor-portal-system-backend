import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { paymentService } from "./payment.service";

const createPayment = catchAsync(async (req: Request, res: Response) => {
  const { amount, appointmentId } = req.body;

  const payment = await paymentService.createBkashPayment(
    amount,
    `INV-${appointmentId}`,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Payment created successfully.",
    data: payment,
  });
});

const executePayment = catchAsync(async (req: Request, res: Response) => {
  const { paymentID } = req.body;

  const result = await paymentService.executeBkashPayment(paymentID);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Payment executed successfully.",
    data: result,
  });
});

const getPaymentDetail = catchAsync(async (req: Request, res: Response) => {
  const { paymentID } = req.params;

  const result = await paymentService.getPaymentDetail(paymentID as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Payment detail fetched successfully.",
    data: result,
  });
});

export const paymentController = {
  createPayment,
  executePayment,
  getPaymentDetail,
};
