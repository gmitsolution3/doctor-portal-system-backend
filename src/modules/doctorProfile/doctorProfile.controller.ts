import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { doctorProfileService } from "./doctorProfile.service";

const getDoctorProfile = catchAsync(async (_req: Request, res: Response) => {
  const doctors = await doctorProfileService.getDoctorProfile();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Doctor profiles fetched successfully",
    data: doctors,
  });
});

const createDoctorProfile = catchAsync(async (req: Request, res: Response) => {
  const newDoctor = await doctorProfileService.createDoctorProfile(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Doctor profile created successfully",
    data: newDoctor,
  });
});

const updateDoctorProfile = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const updatedDoctor = await doctorProfileService.updateDoctorProfile(
    id as string,
    req.body,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Doctor profile updated successfully",
    data: updatedDoctor,
  });
});

const deleteDoctorProfile = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const deletedDoctor = await doctorProfileService.deleteDoctorProfile(
    id as string,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Doctor profile deleted successfully",
    data: deletedDoctor,
  });
});

export const doctorProfileController = {
  getDoctorProfile,
  createDoctorProfile,
  updateDoctorProfile,
  deleteDoctorProfile,
};
