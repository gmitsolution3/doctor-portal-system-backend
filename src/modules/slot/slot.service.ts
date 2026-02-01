// slot.service.ts
import dayjs from "dayjs";
import Appointment from "./../appointment/appointment.model";
import type { TAppointmentType } from "../doctor-availability/doctor-availability.interface";

import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(isSameOrBefore);

const TZ = "Asia/Dhaka";

interface Slot {
  start: string;
  end: string;
  disabled: boolean;
}

export const generateSlots = async (
  date: string,
  type: TAppointmentType,
  startTime: string,
  endTime: string,
  duration: number,
): Promise<Slot[]> => {
  const slots: Slot[] = [];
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

    // past time check
    const slotTime = dayjs.tz(
      `${date} ${slotStart}`,
      "YYYY-MM-DD HH:mm",
      TZ,
    );

    if (slotTime.isBefore(now)) {
      disabled = true;
    }

    console.log({
      date,
      slotStart,
      now,
      condition: dayjs(`${date} ${slotStart}`).isBefore(now),
    });

    // booking overlap check
    const isBooked = bookedSlots.some(
      (b) => b.startTime === slotStart,
    );

    if (isBooked) disabled = true;

    slots.push({
      start: slotStart,
      end: slotEnd,
      disabled,
    });

    current = current.add(duration, "minute");
  }

  return slots;
};
