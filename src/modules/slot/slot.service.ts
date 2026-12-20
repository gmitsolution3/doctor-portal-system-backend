import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import Appointment from "../appointment/appointment.model";
import { TAppointmentType } from "../doctorAvailability/doctorAvailability.types";
import { TSlot } from "./slot.types";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(isSameOrBefore);

const TZ = "Asia/Dhaka";

const generateSlots = async (
  date: string,
  type: TAppointmentType,
  startTime: string,
  endTime: string,
  duration: number,
): Promise<TSlot[]> => {
  const slots: TSlot[] = [];
  let current = dayjs(`${date} ${startTime}`);
  const end = dayjs(`${date} ${endTime}`);
  const now = dayjs().tz(TZ);

  const bookedSlots = await Appointment.find({
    date,
    type,
    status: "BOOKED",
  });

  while (current.add(duration, "minute").isSameOrBefore(end)) {
    const slotStart = current.format("HH:mm");
    const slotEnd = current.add(duration, "minute").format("HH:mm");

    let disabled = false;

    const slotTime = dayjs.tz(`${date} ${slotStart}`, "YYYY-MM-DD HH:mm", TZ);

    if (slotTime.isBefore(now)) {
      disabled = true;
    }

    const isBooked = bookedSlots.some((b) => b.startTime === slotStart);

    if (isBooked) {
      disabled = true;
    }

    slots.push({
      start: slotStart,
      end: slotEnd,
      disabled,
    });

    current = current.add(duration, "minute");
  }

  return slots;
};

export const slotService = {
  generateSlots,
};
