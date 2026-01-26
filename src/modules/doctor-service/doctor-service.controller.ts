import { catchAsync } from "../../utils/catchAsync";
import * as doctorService from "./doctor-service.service";
import status from "http-status";
import { sendResponse } from "../../utils/sendResponse";

export const getDoctorService = catchAsync(async (_req, res) => {
  const services = await doctorService.getDoctorService();

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Doctor services fetched successfully.",
    data: services,
  });
});

export const getDoctorServiceDetail = catchAsync(async (req, res) => {
  const { id } = req.params;
  
  const serviceDetail = await doctorService.getDoctorServiceDetail(
    id as string,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: `Doctor services detail for id - ${id} fetched successfully.`,
    data: serviceDetail,
  });
});

export const createDoctorService = catchAsync(async (req, res) => {
  const serviceData = req.body;

  const result = await doctorService.createDoctorService(serviceData);

  sendResponse(res, {
    statusCode: status.CREATED,
    status: status[status.CREATED],
    message: "Service created successfully.",
    data: result,
  });
});

export const updateDoctorService = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const result = await doctorService.updateDoctorService(
    id as string,
    updateData,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Service updated successfully.",
    data: result,
  });
});

export const deleteDoctorService = catchAsync(async (req, res) => {
  const { id } = req.params;

  const result = await doctorService.deleteDoctorService(
    id as string,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Service deleted successfully.",
    data: result,
  });
});
