import { catchAsync } from "./../../utils/catchAsync";
import * as dashboardService from "./dashboard.service";
import { sendResponse } from "../../utils/sendResponse";
import status from "http-status";

export const getStatistic = catchAsync(async (_req, res) => {
  const statistics = await dashboardService.getStatistic();

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "All dashboard statistics",
    data: statistics,
  });
});

export const getTodaysAppointment = catchAsync(async (_req, res) => {
  const appointments = await dashboardService.getTodaysAppointment();

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Todays all appointments",
    data: appointments,
  });
});

export const getTodaysTimeSchedule = catchAsync(async (_req, res) => {
  const timeSchedules = await dashboardService.getTodaysTimeSchedule();
  
  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Todays all time schedules",
    data: timeSchedules,
  });
})
