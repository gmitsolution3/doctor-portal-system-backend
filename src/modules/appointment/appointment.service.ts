import Appointment from "./appointment.model";
import { AppError } from "../../utils/AppError";
import DoctorAvailability from "./../doctor-availability/doctor-availability.model";
import { IAppointmentPayload } from "./appointment.interface";

export const getAllAppointments = async (
  query: Record<string, any>,
) => {
  const appointmentList = await Appointment.find(query)
    .sort({
      date: -1,
      createdAt: -1,
    })
    .populate("paymentId");

  return appointmentList;
};

export const x = async (id: string) => {
  const appointment = await Appointment.find({ _id: id });

  return appointment;
};

export const createAppointment = async (
  payload: IAppointmentPayload,
) => {
  const { date, startTime, endTime, type } = payload;

  const availabilityExists = await DoctorAvailability.findOne({
    date,
    isActive: true,
    type: { $in: [type] },
    startTime: { $lte: startTime },
    endTime: { $gte: endTime },
  });

  if (!availabilityExists) {
    throw new AppError(400, "Slot is not available");
  }

  const alreadyBooked = await Appointment.findOne({
    date,
    startTime,
    status: "BOOKED",
  });

  if (alreadyBooked) {
    throw new AppError(409, "Slot already booked!");
  }

  return await Appointment.create({
    ...payload,
  });
};

export const updateAppointmentStatus = async (
  id: string,
  status: string,
) => {
  const updatedAppointment = await Appointment.updateOne(
    {
      _id: id,
    },
    {
      $set: {
        status,
      },
    },
  );

  return updatedAppointment;
};

export const rescheduleAppointment = async (
  id: string,
  date: string,
  startTime: string,
  endTime: string,
  type: string,
) => {
  const availabilityExists = await DoctorAvailability.findOne({
    date,
    isActive: true,
    type: { $in: [type] },
    startTime: { $lte: startTime },
    endTime: { $gte: endTime },
  });

  if (!availabilityExists) {
    throw new AppError(400, "Slot is not available");
  }

  const alreadyBooked = await Appointment.findOne({
    date,
    startTime,
    status: "BOOKED",
  });

  if (alreadyBooked) {
    throw new AppError(409, "Slot already booked!");
  }

  const rescheduledAppointment = await Appointment.updateOne(
    {
      _id: id,
    },
    {
      $set: {
        date,
        startTime,
        endTime,
      },
    },
  );

  return rescheduledAppointment;
};
