import httpStatus from "http-status";
import { AppError } from "../../utils/AppError";
import DoctorAvailability from "../doctorAvailability/doctorAvailability.model";
import Appointment from "./appointment.model";
import {
  TAppointmentType,
  TCreateAppointmentPayload,
} from "./appointment.types";

const getAllAppointments = async (query: Record<string, any>) => {
  return Appointment.find(query)
    .sort({ date: -1, createdAt: -1 })
    .populate("paymentId");
};

const getAppointmentById = async (id: string) => {
  const appointment = await Appointment.findById(id).populate("paymentId");

  if (!appointment) {
    throw new AppError(httpStatus.NOT_FOUND, "Appointment not found");
  }

  return appointment;
};

const createAppointment = async (payload: TCreateAppointmentPayload) => {
  const { date, startTime, endTime, type } = payload;

  const availabilityExists = await DoctorAvailability.findOne({
    date,
    isActive: true,
    type: { $in: [type] },
    startTime: { $lte: startTime },
    endTime: { $gte: endTime },
  });

  if (!availabilityExists) {
    throw new AppError(httpStatus.BAD_REQUEST, "Slot is not available");
  }

  const alreadyBooked = await Appointment.findOne({
    date,
    startTime,
    status: "BOOKED",
  });

  if (alreadyBooked) {
    throw new AppError(httpStatus.CONFLICT, "Slot already booked!");
  }

  return Appointment.create({ ...payload });
};

const updateAppointmentStatus = async (id: string, status: string) => {
  return Appointment.updateOne({ _id: id }, { $set: { status } });
};

const rescheduleAppointment = async (
  id: string,
  date: string,
  startTime: string,
  endTime: string,
  type: TAppointmentType,
) => {
  const availabilityExists = await DoctorAvailability.findOne({
    date,
    isActive: true,
    type: { $in: [type] },
    startTime: { $lte: startTime },
    endTime: { $gte: endTime },
  });

  if (!availabilityExists) {
    throw new AppError(httpStatus.BAD_REQUEST, "Slot is not available");
  }

  const alreadyBooked = await Appointment.findOne({
    date,
    startTime,
    status: "BOOKED",
  });

  if (alreadyBooked) {
    throw new AppError(httpStatus.CONFLICT, "Slot already booked!");
  }

  return Appointment.updateOne(
    { _id: id },
    { $set: { date, startTime, endTime } },
  );
};

export const appointmentService = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointmentStatus,
  rescheduleAppointment,
};
