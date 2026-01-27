import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middlewares/error.middleware";
import router from "./routes";

const app = express();

// global middleware configuration
app.use(
  cors({
    origin: ["http://localhost:3000", "https://doctor-portal-rust.vercel.app"],  
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// handle routes
app.use("/api/v1", router);

// handle global error
app.use(errorHandler);

export default app;
