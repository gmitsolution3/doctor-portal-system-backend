// appointment.route.ts
import { Router } from "express";
import * as appointmentController from "./appointment.controller";

const router = Router();

router.get("/", appointmentController.getAllAppointments);

router.get("/:id", appointmentController.getAppointmentById)

router.post("/", appointmentController.createAppointment);

router.patch(
  "/update-status/:id",
  appointmentController.updateAppointmentStatus,
);

router.patch(
  "/reschedule/:id",
  appointmentController.rescheduleAppointment,
);

export default router;
