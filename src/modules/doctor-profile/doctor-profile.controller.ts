import * as doctorService from "./doctor-profile.service";
import { catchAsync } from "../../utils/catchAsync";
import status from "http-status";
import { sendResponse } from "./../../utils/sendResponse";

export const getDoctorProfile = catchAsync(async (req, res) => {
  const doctors = await doctorService.getDoctorProfile();

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Doctor profiles fetched successfully",
    data: doctors,
  });
});

export const createDoctorProfile = catchAsync(async (req, res) => {
  const newDoctor = await doctorService.createDoctorProfile(req.body);

  sendResponse(res, {
    statusCode: status.CREATED,
    status: status[status.CREATED],
    message: "Doctor profile created successfully",
    data: newDoctor,
  });
});

export const updateDoctorProfile = catchAsync(async (req, res) => {
  const { id } = req.params;

  const updatedDoctor = await doctorService.updateDoctorProfile(
    id as string,
    req.body,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Doctor profile updated successfully",
    data: updatedDoctor,
  });
});

export const deleteDoctorProfile = catchAsync(async (req, res) => {
  const { id } = req.params;

  const deletedDoctor = await doctorService.deleteDoctorProfile(
    id as string,
  );

  sendResponse(res, {
    statusCode: status.OK,
    status: status[status.OK],
    message: "Doctor profile deleted successfully",
    data: deletedDoctor,
  });
});
