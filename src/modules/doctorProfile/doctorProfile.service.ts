import DoctorProfile from "./doctorProfile.model";
import {
  TCreateDoctorProfilePayload,
  TUpdateDoctorProfilePayload,
} from "./doctorProfile.types";

const getDoctorProfile = async () => {
  return DoctorProfile.find({});
};

const createDoctorProfile = async (payload: TCreateDoctorProfilePayload) => {
  return DoctorProfile.create(payload);
};

const updateDoctorProfile = async (
  id: string,
  payload: TUpdateDoctorProfilePayload,
) => {
  return DoctorProfile.updateOne({ _id: id }, { $set: payload });
};

const deleteDoctorProfile = async (id: string) => {
  return DoctorProfile.deleteOne({ _id: id });
};

export const doctorProfileService = {
  getDoctorProfile,
  createDoctorProfile,
  updateDoctorProfile,
  deleteDoctorProfile,
};
