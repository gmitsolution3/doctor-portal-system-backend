import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { doctorServiceService } from "./doctorService.service";

const getDoctorService = catchAsync(async (_req: Request, res: Response) => {
  const services = await doctorServiceService.getDoctorService();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Doctor services fetched successfully.",
    data: services,
  });
});

const getDoctorServiceDetail = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const serviceDetail = await doctorServiceService.getDoctorServiceDetail(
      id as string,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: `Doctor services detail for id - ${id} fetched successfully.`,
      data: serviceDetail,
    });
  },
);

const createDoctorService = catchAsync(
  async (req: Request, res: Response) => {
    const result = await doctorServiceService.createDoctorService(req.body);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Service created successfully.",
      data: result,
    });
  },
);

const updateDoctorService = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await doctorServiceService.updateDoctorService(
      id as string,
      req.body,
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Service updated successfully.",
      data: result,
    });
  },
);

const deleteDoctorService = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await doctorServiceService.deleteDoctorService(id as string);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Service deleted successfully.",
      data: result,
    });
  },
);

export const doctorServiceController = {
  getDoctorService,
  getDoctorServiceDetail,
  createDoctorService,
  updateDoctorService,
  deleteDoctorService,
};
