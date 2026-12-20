export interface TDashboardStatistic {
  totalPatients?: { count: number };
  todayAppointments?: { count: number };
  monthlyRevenue?: { amount: number };
  totalRevenue?: { amount: number };
}
