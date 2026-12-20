import { Router } from "express";
import { googleController } from "./google.controller";

const router = Router();

router.get("/connect", googleController.connectGoogleAccount);
router.get("/callback", googleController.googleCallback);
router.get("/check", googleController.checkGoogleAccountStatus);

export default router;
