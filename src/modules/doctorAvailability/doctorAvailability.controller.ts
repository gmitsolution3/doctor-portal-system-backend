import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { doctorAvailabilityService } from "./doctorAvailability.service";
import { TAppointmentType } from "./doctorAvailability.types";

const getDates = catchAsync(async (req: Request, res: Response) => {
  const { type } = req.query;

  const data = await doctorAvailabilityService.getAvailableDates(
    type as TAppointmentType,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All dates doctor available on.",
    data,
  });
});

const getAllDates = catchAsync(async (req: Request, res: Response) => {
  const { type } = req.query;

  const data = await doctorAvailabilityService.getAllAvailableDates(
    type as TAppointmentType,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All dates doctor available on.",
    data,
  });
});

const getByDate = catchAsync(async (req: Request, res: Response) => {
  const { date, type } = req.query;

  const availability = await doctorAvailabilityService.getAvailabilityByDate(
    date as string,
    type as TAppointmentType,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All doctor available time.",
    data: availability,
  });
});

const getSlots = catchAsync(async (req: Request, res: Response) => {
  const { date, type, startTime, endTime } = req.query as {
    date: string;
    type: TAppointmentType;
    startTime: string;
    endTime: string;
  };

  const slots = await doctorAvailabilityService.getSlotsForAvailability(
    date,
    type,
    startTime,
    endTime,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All time slots.",
    data: slots,
  });
});

const createAvailability = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorAvailabilityService.createAvailability(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Time slot created",
    data: result,
  });
});

const createAvailabilityByRange = catchAsync(
  async (req: Request, res: Response) => {
    const result = await doctorAvailabilityService.createAvailabilityByRange(
      req.body,
    );

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Time slot created by range",
      data: result,
    });
  },
);

const toggleAvailabilityStatus = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await doctorAvailabilityService.toggleAvailabilityStatus(
      id as string,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Availability status updated successfully",
      data: result,
    });
  },
);

const deleteAvailability = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await doctorAvailabilityService.deleteAvailability(
    id as string,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Availability deleted successfully",
    data: result,
  });
});

export const doctorAvailabilityController = {
  getDates,
  getAllDates,
  getByDate,
  getSlots,
  createAvailability,
  createAvailabilityByRange,
  toggleAvailabilityStatus,
  deleteAvailability,
};
