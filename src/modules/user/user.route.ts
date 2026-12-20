import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { validateRequest } from "../../middlewares/validateRequest";
import { userController } from "./user.controller";
import {
  loginUserValidationSchema,
  registerUserValidationSchema,
} from "./user.validation";

const router = Router();

router.post(
  "/register",
  validateRequest(registerUserValidationSchema),
  userController.registerUser,
);
router.post(
  "/login",
  validateRequest(loginUserValidationSchema),
  userController.loginUser,
);
router.post("/logout", userController.logoutUser);
router.get("/me", authenticate, userController.userSession);

export default router;
