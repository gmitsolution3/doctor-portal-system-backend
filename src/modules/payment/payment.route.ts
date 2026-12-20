import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { paymentController } from "./payment.controller";
import {
  createPaymentValidationSchema,
  executePaymentValidationSchema,
  paymentIdParamValidationSchema,
} from "./payment.validation";

const router = Router();

router.post(
  "/create-payment",
  validateRequest(createPaymentValidationSchema),
  paymentController.createPayment,
);
router.post(
  "/execute-payment",
  validateRequest(executePaymentValidationSchema),
  paymentController.executePayment,
);
router.get(
  "/get-detail/:paymentID",
  validateRequest(paymentIdParamValidationSchema),
  paymentController.getPaymentDetail,
);

export default router;
