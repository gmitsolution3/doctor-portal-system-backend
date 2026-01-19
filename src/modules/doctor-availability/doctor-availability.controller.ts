import { catchAsync } from "../../utils/catchAsync";
import * as availabilityService from "./doctor-availability.service";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";
import type { TAppointmentType } from "../appointment/appointment.interface";

export const getDates = catchAsync(async (req, res) => {
  const { type } = req.query;

  const data = await availabilityService.getAvailableDates(
    type as TAppointmentType,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "All dates doctor available on.",
    data,
  });
});

//? for admin panel
export const getAllDates = catchAsync(async (req, res) => {
  const { type } = req.query;

  const data = await availabilityService.getAllAvailableDates(
    type as TAppointmentType,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "All dates doctor available on.",
    data,
  });
});

export const getByDate = catchAsync(async (req, res) => {
  const { date, type } = req.query;
  const availability =
    await availabilityService.getAvailabilityByDate(
      date as string,
      type as TAppointmentType,
    );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "All doctor available time.",
    data: availability,
  });
});

export const getSlots = catchAsync(async (req, res) => {
  const { date, type, startTime, endTime } = req.query as {
    date: string;
    type: TAppointmentType;
    startTime: string;
    endTime: string;
  };

  const slots = await availabilityService.getSlotsForAvailability(
    date,
    type,
    startTime,
    endTime,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "All time slots.",
    data: slots,
  });
});

export const createAvailability = catchAsync(async (req, res) => {
  const result = await availabilityService.createAvailability(
    req.body,
  );

  sendResponse(res, {
    statusCode: status.CREATED,
    status: status[status.CREATED],
    message: "Time slot created",
    data: result,
  });
});

export const createAvailabilityByRange = catchAsync(
  async (req, res) => {
    const result =
      await availabilityService.createAvailabilityByRange(req.body);

    sendResponse(res, {
      statusCode: status.CREATED,
      status: status[status.CREATED],
      message: "Time created slot created by range",
      data: result,
    });
  },
);

export const toggleAvailabilityStatus = catchAsync(
  async (req, res) => {
    const { id } = req.params;

    const result =
      await availabilityService.toggoleAvailabilityStatus(
        id as string,
      );

    sendResponse(res, {
      statusCode: status.OK,
      status: status[status.OK],
      message: "Availability status updated successfully",
      data: result,
    });
  },
);

export const deleteAvailability = catchAsync(async (req, res) => {
  const { id } = req.params;

  const result = await availabilityService.deleteAvailability(
    id as string,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Availability deleted successfully",
    data: result,
  });
});
