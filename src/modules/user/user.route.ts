import { Router } from "express";
import * as userController from "./user.controller";
import { verifyAuth } from "../../middlewares/verifyAuth";

const router = Router();

router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);
router.post("/logout", userController.logoutUser);

router.get("/me", verifyAuth, userController.userSession);

export default router;
