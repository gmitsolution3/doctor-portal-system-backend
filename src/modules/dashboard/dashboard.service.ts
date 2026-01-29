import Appointment from "../appointment/appointment.model";
import DoctorAvailability from "./../doctor-availability/doctor-availability.model";

export const getStatistic = async () => {
  const today = new Date().toISOString().split("T")[0];
  const date = new Date();

  const startOfMonth = new Date(
    date.getFullYear(),
    date.getMonth(),
    1,
  );

  const startOfNextMonth = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    1,
  );

  const startOfMonthStr = startOfMonth.toISOString().split("T")[0];
  const startOfNextMonthStr = startOfNextMonth
    .toISOString()
    .split("T")[0];

  const totalPatients = await Appointment.aggregate([
    {
      $match: {
        status: "BOOKED",
        isPaid: true,
      },
    },
    {
      $count: "count",
    },
    {
      $project: {
        count: 1,
      },
    },
  ]);

  const todayAppointments = await Appointment.aggregate([
    {
      $match: {
        date: today,
      },
    },
    {
      $count: "count",
    },
    {
      $project: {
        count: 1,
      },
    },
  ]);

  const monthlyRevenue = await Appointment.aggregate([
    {
      $match: {
        isPaid: true,
        date: {
          $gte: startOfMonthStr,
          $lte: startOfNextMonthStr,
        },
      },
    },
    {
      $group: {
        _id: null,
        amount: {
          $sum: "$consultationFee",
        },
      },
    },
    {
      $project: {
        _id: 0,
        amount: 1,
      },
    },
  ]);

  const totalRevenue = await Appointment.aggregate([
    {
      $match: {
        isPaid: true,
      },
    },
    {
      $group: {
        _id: null,
        amount: {
          $sum: "$consultationFee",
        },
      },
    },
    {
      $project: {
        _id: 0,
        amount: 1,
      },
    },
  ]);

  return {
    totalPatients: totalPatients[0],
    todayAppointments: todayAppointments[0],
    monthlyRevenue: monthlyRevenue[0],
    totalRevenue: totalRevenue[0],
  };
};

export const getTodaysAppointment = async () => {
  const today = new Date().toISOString().split("T")[0];

  const appointments = await Appointment.find({
    date: today,
  });

  return appointments;
};

export const getTodaysTimeSchedule = async () => {
  const today = new Date().toISOString().split("T")[0];

  const timeSchedules = await DoctorAvailability.find({
    isActive: true,
    date: today,
  });

  return timeSchedules;
};
