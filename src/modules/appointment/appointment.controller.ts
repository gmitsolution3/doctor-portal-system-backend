import * as appointmentService from "./appointment.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

export const getAllAppointments = catchAsync(async (req, res) => {
  const { status, type, isPaid } = req.query;

  let query: Record<string, any> = {};

  if (status) {
    query.status = status;
  }

  if (type) {
    query.type = type;
  }

  if (isPaid) {
    query.isPaid = isPaid;
  }

  const appointmentList =
    await appointmentService.getAllAppointments(query);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    status: httpStatus[httpStatus.OK],
    message: "All appointment list.",
    data: appointmentList,
  });
});

export const getAppointmentById = catchAsync(async (req, res) => {
  const { id } = req.params;

  const appointment = await appointmentService.getAppointmentById(
    id as string,
  );

  sendResponse(res, {
    statusCode: 200,
    status: "OK",
    data: appointment,
  });
});

export const createAppointment = catchAsync(async (req, res) => {
  const appointment = await appointmentService.createAppointment(
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    status: httpStatus[httpStatus.CREATED],
    message: "Appointment booked successfully.",
    data: appointment,
  });
});

export const updateAppointmentStatus = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const updatedAppointment =
      await appointmentService.updateAppointmentStatus(
        id as string,
        status,
      );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      status: httpStatus[httpStatus.OK],
      message:
        status === "CANCELLED"
          ? "Appointment cancelled successfully"
          : `Appointment status updated to ${status} successfully.`,
      data: updatedAppointment,
    });
  },
);

export const rescheduleAppointment = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { date, startTime, endTime, type } = req.body;

  const rescheduledAppointment =
    await appointmentService.rescheduleAppointment(
      id as string,
      date,
      startTime,
      endTime,
      type,
    );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    status: httpStatus[httpStatus.OK],
    message: "Appointment has been rescheduled.",
    data: rescheduledAppointment,
  });
});
