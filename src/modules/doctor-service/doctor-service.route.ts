import { Router } from "express";
import * as doctorServiceController from "./doctor-service.controller";

const router = Router();

router.get("/", doctorServiceController.getDoctorService);
router.post("/", doctorServiceController.createDoctorService);
router.patch("/:id", doctorServiceController.updateDoctorService);
router.delete("/:id", doctorServiceController.deleteDoctorService);

export default router;
