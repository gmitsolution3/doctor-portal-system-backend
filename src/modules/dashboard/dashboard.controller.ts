import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { dashboardService } from "./dashboard.service";

const getStatistic = catchAsync(async (_req: Request, res: Response) => {
  const statistics = await dashboardService.getStatistic();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "All dashboard statistics",
    data: statistics,
  });
});

const getTodaysAppointment = catchAsync(
  async (_req: Request, res: Response) => {
    const appointments = await dashboardService.getTodaysAppointment();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Todays all appointments",
      data: appointments,
    });
  },
);

const getTodaysTimeSchedule = catchAsync(
  async (_req: Request, res: Response) => {
    const timeSchedules = await dashboardService.getTodaysTimeSchedule();

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Todays all time schedules",
      data: timeSchedules,
    });
  },
);

export const dashboardController = {
  getStatistic,
  getTodaysAppointment,
  getTodaysTimeSchedule,
};
