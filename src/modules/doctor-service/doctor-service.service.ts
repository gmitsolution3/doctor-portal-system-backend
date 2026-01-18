import { IDoctorService } from "./doctor-service.interface";
import DoctorService from "./doctor-service.model";
import { AppError } from "../../utils/AppError";
import status from "http-status";

export const getDoctorService = async () => {
  const services = await DoctorService.find({});
  return services;
};

export const createDoctorService = async (
  payload: IDoctorService,
) => {
  const serviceExist = await DoctorService.findOne({
    title: payload.title,
  });

  if (serviceExist) {
    throw new AppError(
      status.CONFLICT,
      "This service Already Exist!",
    );
  }

  const result = await DoctorService.create(payload);

  if (!result._id) {
    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      "Service was not created!",
    );
  }

  return result;
};

export const updateDoctorService = async (
  id: string,
  payload: Partial<IDoctorService>,
) => {
  const query = {
    _id: id,
  };

  const updatedDoc = {
    $set: payload,
  };

  const updatedService = await DoctorService.updateOne(
    query,
    updatedDoc,
  );

  return updatedService;
};

export const deleteDoctorService = async (id: string) => {
  const deletedService = await DoctorService.deleteOne({
    _id: id,
  });
  return deletedService;
};
