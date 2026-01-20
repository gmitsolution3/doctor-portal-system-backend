// appointment.route.ts
import { Router } from "express";
import * as appointmentController from "./appointment.controller";

const router = Router();

router.post("/", appointmentController.createAppointment);

router.get("/", appointmentController.getAllAppointments);

export default router;
