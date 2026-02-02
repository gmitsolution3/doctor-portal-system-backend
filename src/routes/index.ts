import { Router } from "express";
import defaultController from "../modules/default/default.controller";
import doctorServiceRoute from "../modules/doctor-service/doctor-service.route";
import doctorAvailaabilityRoute from "../modules/doctor-availability/doctor-availability.route";
import appointmentRoute from "../modules/appointment/appointment.route";
import doctorRoute from "../modules/doctor-profile/doctor-profile.route";
import authRoute from "../modules/user/user.route";
import dashboardRoute from "../modules/dashboard/dashboard.route";
import paymentRoute from "../modules/payment/payment.route";
import googleRoute from "../modules/google/google.route";

const router = Router();

router.get("/", defaultController);
router.use("/doctor-service", doctorServiceRoute);
router.use("/doctor-availability", doctorAvailaabilityRoute);
router.use("/appointment", appointmentRoute);
router.use("/doctor-profile", doctorRoute);
router.use("/auth", authRoute);
router.use("/dashboard", dashboardRoute);
router.use("/payment", paymentRoute);
router.use("/google", googleRoute);

export default router;
