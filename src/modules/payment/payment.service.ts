import axios from "axios";
import httpStatus from "http-status";
import { Types } from "mongoose";
import { AppError } from "../../utils/AppError";
import { getBkashToken } from "../../utils/bkash";
import Appointment from "../appointment/appointment.model";
import { googleService } from "../google/google.service";
import Payment from "./payment.model";

const createBkashPayment = async (amount: number, invoice: string) => {
  const token = await getBkashToken();
  const appointmentId = invoice.split("-")[1];

  const res = await axios.post(
    process.env.BKASH_CREATE_PAYMENT_URL!,
    {
      mode: "0011",
      payerReference: "DoctorPortal",
      callbackURL: process.env.BKASH_CALLBACK_URL,
      amount,
      currency: "BDT",
      intent: "sale",
      merchantInvoiceNumber: invoice,
    },
    {
      headers: {
        Authorization: token,
        "X-App-Key": process.env.BKASH_API_KEY!,
      },
    },
  );

  const paymentResponse = await Payment.create({
    paymentID: res?.data?.paymentID,
    amount: parseFloat(res?.data?.amount),
    appointmentId,
  });

  await Appointment.updateOne(
    { _id: new Types.ObjectId(appointmentId) },
    { $set: { paymentId: paymentResponse?._id } },
  );

  return res.data;
};

const executeBkashPayment = async (paymentID: string) => {
  const token = await getBkashToken();

  if (!token) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Missing bKash token");
  }

  const res = await axios.post(
    process.env.BKASH_EXECUTE_PAYMENT_URL!,
    { paymentID },
    {
      headers: {
        Authorization: token,
        "X-App-Key": process.env.BKASH_API_KEY!,
      },
    },
  );

  if (res.data.statusCode !== "0000") {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Payment execution failed",
    );
  }

  const appointment = await Appointment.findById(
    new Types.ObjectId(res?.data?.merchantInvoiceNumber.split("-")[1]),
  );

  if (!appointment) {
    throw new AppError(httpStatus.BAD_REQUEST, "Appointment not available.");
  }

  await Payment.updateOne(
    { paymentID: res?.data?.paymentID },
    {
      $set: {
        trxID: res?.data?.trxID,
        status: "PAID",
      },
    },
  );

  const startTime = `${appointment.date}T${appointment.startTime}:00`;
  const endTime = `${appointment.date}T${appointment.endTime}:00`;

  const meeting = await googleService.createGoogleMeet(startTime, endTime);

  appointment.status = "BOOKED";
  appointment.isPaid = true;
  appointment.meeting = {
    meetLink: meeting?.meetLink ?? "",
    eventId: meeting?.eventId ?? "",
  };

  await appointment.save();

  return res.data;
};

const getPaymentDetail = async (paymentID: string) => {
  return Payment.findOne({ paymentID }).populate("appointmentId");
};

export const paymentService = {
  createBkashPayment,
  executeBkashPayment,
  getPaymentDetail,
};
