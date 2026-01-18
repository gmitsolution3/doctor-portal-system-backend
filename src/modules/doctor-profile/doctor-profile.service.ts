import DoctorProfile from "./doctor-profile.model";
import { IDoctorPayload } from "./doctor-profile.interface";

export const getDoctorProfile = async () => {
  const doctors = await DoctorProfile.find({});
  return doctors;
};

export const createDoctorProfile = async (
  payload: IDoctorPayload,
) => {
  const newDoctor = await DoctorProfile.create(payload);
  return newDoctor;
};

export const updateDoctorProfile = async (
  id: string,
  payload: IDoctorPayload,
) => {
  const query = { _id: id };

  const updatedDoc = {
    $set: payload,
  };

  const updatedDoctor = await DoctorProfile.updateOne(
    query,
    updatedDoc,
  );
  return updatedDoctor;
};

export const deleteDoctorProfile = async (id: string) => {
  const deletedDoctor = await DoctorProfile.deleteOne({ _id: id });
  return deletedDoctor;
};
