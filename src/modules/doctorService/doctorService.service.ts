import httpStatus from "http-status";
import { AppError } from "../../utils/AppError";
import DoctorService from "./doctorService.model";
import { TDoctorService } from "./doctorService.types";

const getDoctorService = async () => {
  return DoctorService.find({});
};

const getDoctorServiceDetail = async (id: string) => {
  const serviceDetail = await DoctorService.findOne({ _id: id });

  if (!serviceDetail) {
    throw new AppError(httpStatus.NOT_FOUND, "No service found for this id");
  }

  return serviceDetail;
};

const createDoctorService = async (payload: TDoctorService) => {
  const serviceExist = await DoctorService.findOne({ title: payload.title });

  if (serviceExist) {
    throw new AppError(httpStatus.CONFLICT, "This service already exists!");
  }

  const result = await DoctorService.create(payload);

  if (!result._id) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Service was not created!",
    );
  }

  return result;
};

const updateDoctorService = async (
  id: string,
  payload: Partial<TDoctorService>,
) => {
  return DoctorService.updateOne({ _id: id }, { $set: payload });
};

const deleteDoctorService = async (id: string) => {
  return DoctorService.deleteOne({ _id: id });
};

export const doctorServiceService = {
  getDoctorService,
  getDoctorServiceDetail,
  createDoctorService,
  updateDoctorService,
  deleteDoctorService,
};
