import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import httpStatus from "http-status";
import { AppError } from "../../utils/AppError";
import { normalizeTo24Hour } from "../../utils/normalizeTime";
import { doctorProfileService } from "../doctorProfile/doctorProfile.service";
import { slotService } from "../slot/slot.service";
import DoctorAvailability from "./doctorAvailability.model";
import {
  TAppointmentType,
  TCreateAvailabilityPayload,
  TCreateRangePayload,
} from "./doctorAvailability.types";

dayjs.extend(isSameOrBefore);

const DAY_MAP: Record<string, number> = {
  SUN: 0,
  MON: 1,
  TUE: 2,
  WED: 3,
  THU: 4,
  FRI: 5,
  SAT: 6,
};

const getAvailableDates = async (type: TAppointmentType) => {
  const today = dayjs().format("YYYY-MM-DD");

  const dates = await DoctorAvailability.distinct("date", {
    isActive: true,
    date: { $gte: today },
    type,
  });

  const timeWindow = await DoctorAvailability.find({
    isActive: true,
    date: { $gte: today },
    type,
  });

  return {
    dates,
    timeWindow,
  };
};

const getAllAvailableDates = async (type: TAppointmentType) => {
  return DoctorAvailability.find({ type }).sort({
    date: -1,
    startTime: 1,
  });
};

const getAvailabilityByDate = async (
  date: string,
  type: TAppointmentType,
) => {
  return DoctorAvailability.find({
    date,
    isActive: true,
    type: { $in: [type] },
  }).sort({ startTime: 1 });
};

const getSlotsForAvailability = async (
  date: string,
  type: TAppointmentType,
  startTime: string,
  endTime: string,
) => {
  const doctorProfile = await doctorProfileService.getDoctorProfile();

  if (!doctorProfile.length) {
    throw new AppError(httpStatus.NOT_FOUND, "Doctor profile not found");
  }

  const doctor = doctorProfile[0];
  return slotService.generateSlots(
    date,
    type,
    startTime,
    endTime,
    doctor.sessionDuration,
  );
};

const createAvailability = async (payload: TCreateAvailabilityPayload) => {
  const { date, startTime, endTime, type } = payload;

  if (!date || !startTime || !endTime || !type) {
    throw new AppError(httpStatus.BAD_REQUEST, "Missing required fields");
  }

  const normalizedStartTime = normalizeTo24Hour(startTime);
  const normalizedEndTime = normalizeTo24Hour(endTime);

  if (normalizedStartTime >= normalizedEndTime) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Start time must be before end time",
    );
  }

  const exactExists = await DoctorAvailability.findOne({
    date,
    startTime: normalizedStartTime,
    endTime: normalizedEndTime,
    type,
    isActive: true,
  });

  if (exactExists) {
    throw new AppError(httpStatus.CONFLICT, "Availability already exists");
  }

  const overlapping = await DoctorAvailability.findOne({
    date,
    isActive: true,
    type: { $in: [type] },
    $or: [
      {
        startTime: {
          $lt: normalizedEndTime,
          $gte: normalizedStartTime,
        },
      },
      {
        endTime: {
          $gt: normalizedStartTime,
          $lte: normalizedEndTime,
        },
      },
      {
        $and: [
          { startTime: { $lte: normalizedStartTime } },
          { endTime: { $gte: normalizedEndTime } },
        ],
      },
    ],
  });

  if (overlapping) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Availability overlaps with existing schedule",
    );
  }

  return DoctorAvailability.create({
    date,
    startTime: normalizedStartTime,
    endTime: normalizedEndTime,
    type,
  });
};

const createAvailabilityByRange = async (payload: TCreateRangePayload) => {
  const { startDate, endDate, daysOfWeek, timeWindows } = payload;

  if (!timeWindows?.length) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "At least one time window is required",
    );
  }

  const start = dayjs(startDate);
  const end = dayjs(endDate);

  if (!start.isValid() || !end.isValid()) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid date format");
  }

  if (end.isBefore(start)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "End date must be after start date",
    );
  }

  const validDays = daysOfWeek.map((d) => DAY_MAP[d]);

  if (validDays.some((d) => d === undefined)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid day of week");
  }

  const normalizedTimeWindows = timeWindows.map((w) => {
    const startTime = normalizeTo24Hour(w.startTime);
    const endTime = normalizeTo24Hour(w.endTime);

    if (startTime >= endTime) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        `Invalid time window ${w.startTime} - ${w.endTime}`,
      );
    }

    return {
      startTime,
      endTime,
      type: w.type,
    };
  });

  const dates: string[] = [];
  let current = start;

  while (current.isSameOrBefore(end)) {
    if (validDays.includes(current.day())) {
      dates.push(current.format("YYYY-MM-DD"));
    }
    current = current.add(1, "day");
  }

  if (!dates.length) {
    throw new AppError(httpStatus.BAD_REQUEST, "No matching dates found");
  }

  const docs: TCreateAvailabilityPayload[] = [];

  for (const date of dates) {
    for (const window of normalizedTimeWindows) {
      docs.push({
        date,
        startTime: window.startTime,
        endTime: window.endTime,
        type: window.type,
      });
    }
  }

  const existing = await DoctorAvailability.find({
    date: { $in: dates },
    isActive: true,
    $or: normalizedTimeWindows.map((w) => ({
      startTime: w.startTime,
      endTime: w.endTime,
      type: w.type,
    })),
  });

  const existingKey = new Set(
    existing.map((e) => `${e.date}-${e.startTime}-${e.endTime}-${e.type}`),
  );

  const filteredDocs = docs.filter(
    (d) => !existingKey.has(`${d.date}-${d.startTime}-${d.endTime}-${d.type}`),
  );

  if (!filteredDocs.length) {
    throw new AppError(httpStatus.CONFLICT, "All availability already exists");
  }

  return DoctorAvailability.insertMany(filteredDocs);
};

const toggleAvailabilityStatus = async (id: string) => {
  const availability = await DoctorAvailability.findById(id);
  if (!availability) {
    throw new AppError(httpStatus.NOT_FOUND, "Availability not found");
  }

  availability.isActive = !availability.isActive;
  return availability.save();
};

const deleteAvailability = async (id: string) => {
  return DoctorAvailability.deleteOne({ _id: id });
};

export const doctorAvailabilityService = {
  getAvailableDates,
  getAllAvailableDates,
  getAvailabilityByDate,
  getSlotsForAvailability,
  createAvailability,
  createAvailabilityByRange,
  toggleAvailabilityStatus,
  deleteAvailability,
};
