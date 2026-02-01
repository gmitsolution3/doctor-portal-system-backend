import { Router } from "express";
import * as paymentController from "./payment.controller";

const router = Router();

router.post("/create-payment", paymentController.createPayment);

router.post("/execute-payment", paymentController.executePayment);

router.get("/get-detail/:paymentID", paymentController.getPaymentDetail);

export default router;
