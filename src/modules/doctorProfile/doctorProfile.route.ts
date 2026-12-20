import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { doctorProfileController } from "./doctorProfile.controller";
import {
  createDoctorProfileValidationSchema,
  deleteDoctorProfileValidationSchema,
  updateDoctorProfileValidationSchema,
} from "./doctorProfile.validation";

const router = Router();

router.post(
  "/",
  validateRequest(createDoctorProfileValidationSchema),
  doctorProfileController.createDoctorProfile,
);
router.get("/", doctorProfileController.getDoctorProfile);
router.patch(
  "/:id",
  validateRequest(updateDoctorProfileValidationSchema),
  doctorProfileController.updateDoctorProfile,
);
router.delete(
  "/:id",
  validateRequest(deleteDoctorProfileValidationSchema),
  doctorProfileController.deleteDoctorProfile,
);

export default router;
