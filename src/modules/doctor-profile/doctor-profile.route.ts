import { Router } from "express";
import * as doctorProfileController from "./doctor-profile.controller";
import { verifyAuth } from "../../middlewares/verifyAuth";
import { authorize } from "../../middlewares/authorize";

const router = Router();

//? create new doctor profile
router.post("/", doctorProfileController.createDoctorProfile);

//? get doctor profiles
router.get(
  "/",
  verifyAuth,
  authorize("ADMIN"),
  doctorProfileController.getDoctorProfile,
);

//? update doctor profile
router.patch("/:id", doctorProfileController.updateDoctorProfile);

//? delete doctor profile
router.delete("/:id", doctorProfileController.deleteDoctorProfile);
export default router;
