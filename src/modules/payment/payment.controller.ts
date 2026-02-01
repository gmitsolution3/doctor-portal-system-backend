import * as paymentService from "./payment.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";

export const createPayment = catchAsync(async (req, res) => {
  const { amount, appointmentId } = req.body;

  const payment = await paymentService.createBkashPayment(
    amount,
    `INV-${appointmentId}`,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    data: payment,
  });
});

export const executePayment = catchAsync(async (req, res) => {
  const { paymentID } = req.body;

  const result = await paymentService.executeBkashPayment(paymentID);

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    data: result,
  });
});
