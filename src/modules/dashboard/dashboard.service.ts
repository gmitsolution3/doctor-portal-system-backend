import Appointment from "../appointment/appointment.model";
import DoctorAvailability from "../doctorAvailability/doctorAvailability.model";
import { TDashboardStatistic } from "./dashboard.types";

const getStatistic = async (): Promise<TDashboardStatistic> => {
  const today = new Date().toISOString().split("T")[0];
  const date = new Date();

  const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const startOfNextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);

  const startOfMonthStr = startOfMonth.toISOString().split("T")[0];
  const startOfNextMonthStr = startOfNextMonth.toISOString().split("T")[0];

  const [totalPatients, todayAppointments, monthlyRevenue, totalRevenue] =
    await Promise.all([
      Appointment.aggregate([
        { $match: { status: "BOOKED", isPaid: true } },
        { $count: "count" },
        { $project: { count: 1 } },
      ]),
      Appointment.aggregate([
        { $match: { date: today } },
        { $count: "count" },
        { $project: { count: 1 } },
      ]),
      Appointment.aggregate([
        {
          $match: {
            isPaid: true,
            date: { $gte: startOfMonthStr, $lte: startOfNextMonthStr },
          },
        },
        { $group: { _id: null, amount: { $sum: "$consultationFee" } } },
        { $project: { _id: 0, amount: 1 } },
      ]),
      Appointment.aggregate([
        { $match: { isPaid: true } },
        { $group: { _id: null, amount: { $sum: "$consultationFee" } } },
        { $project: { _id: 0, amount: 1 } },
      ]),
    ]);

  return {
    totalPatients: totalPatients[0],
    todayAppointments: todayAppointments[0],
    monthlyRevenue: monthlyRevenue[0],
    totalRevenue: totalRevenue[0],
  };
};

const getTodaysAppointment = async () => {
  const today = new Date().toISOString().split("T")[0];
  return Appointment.find({ date: today });
};

const getTodaysTimeSchedule = async () => {
  const today = new Date().toISOString().split("T")[0];
  return DoctorAvailability.find({ date: today });
};

export const dashboardService = {
  getStatistic,
  getTodaysAppointment,
  getTodaysTimeSchedule,
};
