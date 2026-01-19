import { Router } from "express";
import * as availabilityController from "./doctor-availability.controller";

const router = Router();

router.get("/dates", availabilityController.getDates);
router.get("/all-dates", availabilityController.getAllDates);
router.get("/by-date", availabilityController.getByDate);
router.get("/slots/generate", availabilityController.getSlots);

router.post("/", availabilityController.createAvailability);

router.post(
  "/range",
  availabilityController.createAvailabilityByRange,
);

router.patch(
  "/:id/toggle-status",
  availabilityController.toggleAvailabilityStatus,
);

router.delete(
  "/:id/delete",
  availabilityController.deleteAvailability,
);

export default router;
