import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { appointmentController } from "./appointment.controller";
import {
  appointmentIdParamValidationSchema,
  createAppointmentValidationSchema,
  rescheduleAppointmentValidationSchema,
  updateAppointmentStatusValidationSchema,
} from "./appointment.validation";

const router = Router();

router.get("/", appointmentController.getAllAppointments);
router.get(
  "/:id",
  validateRequest(appointmentIdParamValidationSchema),
  appointmentController.getAppointmentById,
);
router.post(
  "/",
  validateRequest(createAppointmentValidationSchema),
  appointmentController.createAppointment,
);
router.patch(
  "/update-status/:id",
  validateRequest(updateAppointmentStatusValidationSchema),
  appointmentController.updateAppointmentStatus,
);
router.patch(
  "/reschedule/:id",
  validateRequest(rescheduleAppointmentValidationSchema),
  appointmentController.rescheduleAppointment,
);

export default router;
