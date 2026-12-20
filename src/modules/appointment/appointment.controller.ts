import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { appointmentService } from "./appointment.service";

const getAllAppointments = catchAsync(async (req: Request, res: Response) => {
  const { status, type, isPaid } = req.query;

  const query: Record<string, any> = {};

  if (status) query.status = status;
  if (type) query.type = type;
  if (isPaid !== undefined) query.isPaid = isPaid;

  const appointmentList = await appointmentService.getAllAppointments(query);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All appointment list.",
    data: appointmentList,
  });
});

const getAppointmentById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const appointment = await appointmentService.getAppointmentById(id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Appointment fetched successfully.",
    data: appointment,
  });
});

const createAppointment = catchAsync(async (req: Request, res: Response) => {
  const appointment = await appointmentService.createAppointment(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Appointment booked successfully.",
    data: appointment,
  });
});

const updateAppointmentStatus = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const updatedAppointment = await appointmentService.updateAppointmentStatus(
      id as string,
      status,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message:
        status === "CANCELLED"
          ? "Appointment cancelled successfully"
          : `Appointment status updated to ${status} successfully.`,
      data: updatedAppointment,
    });
  },
);

const rescheduleAppointment = catchAsync(
  async (req: Request, res: Response) => {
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
      success: true,
      message: "Appointment has been rescheduled.",
      data: rescheduledAppointment,
    });
  },
);

export const appointmentController = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointmentStatus,
  rescheduleAppointment,
};
