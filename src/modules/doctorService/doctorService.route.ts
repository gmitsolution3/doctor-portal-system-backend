import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { doctorServiceController } from "./doctorService.controller";
import {
  createDoctorServiceValidationSchema,
  idParamValidationSchema,
  updateDoctorServiceValidationSchema,
} from "./doctorService.validation";

const router = Router();

router.get("/", doctorServiceController.getDoctorService);
router.get(
  "/detail/:id",
  validateRequest(idParamValidationSchema),
  doctorServiceController.getDoctorServiceDetail,
);
router.post(
  "/",
  validateRequest(createDoctorServiceValidationSchema),
  doctorServiceController.createDoctorService,
);
router.patch(
  "/:id",
  validateRequest(updateDoctorServiceValidationSchema),
  doctorServiceController.updateDoctorService,
);
router.delete(
  "/:id",
  validateRequest(idParamValidationSchema),
  doctorServiceController.deleteDoctorService,
);

export default router;
