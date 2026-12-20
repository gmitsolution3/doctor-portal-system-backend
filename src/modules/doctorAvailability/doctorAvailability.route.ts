import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { doctorAvailabilityController } from "./doctorAvailability.controller";
import {
  availabilityIdParamValidationSchema,
  createAvailabilityByRangeValidationSchema,
  createAvailabilityValidationSchema,
} from "./doctorAvailability.validation";

const router = Router();

router.get("/dates", doctorAvailabilityController.getDates);
router.get("/all-dates", doctorAvailabilityController.getAllDates);
router.get("/by-date", doctorAvailabilityController.getByDate);
router.get("/slots/generate", doctorAvailabilityController.getSlots);

router.post(
  "/",
  validateRequest(createAvailabilityValidationSchema),
  doctorAvailabilityController.createAvailability,
);
router.post(
  "/range",
  validateRequest(createAvailabilityByRangeValidationSchema),
  doctorAvailabilityController.createAvailabilityByRange,
);
router.patch(
  "/:id/toggle-status",
  validateRequest(availabilityIdParamValidationSchema),
  doctorAvailabilityController.toggleAvailabilityStatus,
);
router.delete(
  "/:id/delete",
  validateRequest(availabilityIdParamValidationSchema),
  doctorAvailabilityController.deleteAvailability,
);

export default router;
