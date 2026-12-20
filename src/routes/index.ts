import { Router } from "express";
import appointmentRoutes from "../modules/appointment/appointment.route";
import dashboardRoutes from "../modules/dashboard/dashboard.route";
import doctorAvailabilityRoutes from "../modules/doctorAvailability/doctorAvailability.route";
import doctorProfileRoutes from "../modules/doctorProfile/doctorProfile.route";
import doctorServiceRoutes from "../modules/doctorService/doctorService.route";
import googleRoutes from "../modules/google/google.route";
import healthRoutes from "../modules/health/health.route";
import paymentRoutes from "../modules/payment/payment.route";
import userRoutes from "../modules/user/user.route";

const router = Router();

const moduleRoutes: {
  path: string;
  route: Router;
}[] = [
  {
    path: "/",
    route: healthRoutes,
  },
  {
    path: "/health",
    route: healthRoutes,
  },
  {
    path: "/auth",
    route: userRoutes,
  },
  {
    path: "/doctor-profile",
    route: doctorProfileRoutes,
  },
  {
    path: "/doctor-service",
    route: doctorServiceRoutes,
  },
  {
    path: "/doctor-availability",
    route: doctorAvailabilityRoutes,
  },
  {
    path: "/appointment",
    route: appointmentRoutes,
  },
  {
    path: "/payment",
    route: paymentRoutes,
  },
  {
    path: "/google",
    route: googleRoutes,
  },
  {
    path: "/dashboard",
    route: dashboardRoutes,
  },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
