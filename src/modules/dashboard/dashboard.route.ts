import { Router } from "express";
import * as dashboardController from "./dashboard.controller";

const router = Router();

router.get("/statistic", dashboardController.getStatistic);

router.get(
  "/todays-appointment",
  dashboardController.getTodaysAppointment,
);

router.get(
  "/todays-time-schedule",
  dashboardController.getTodaysTimeSchedule,
);

export default router;
