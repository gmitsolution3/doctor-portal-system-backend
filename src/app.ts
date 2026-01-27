import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middlewares/error.middleware";
import router from "./routes";

const app = express();
app.use(cookieParser());
app.use(express.json());

app.set("trust proxy", 1);

// global middleware configuration
app.use(
  cors({
    origin: [
      "https://doctor-portal-rust.vercel.app",
      "http://localhost:3000",
    ],
    credentials: true,
  }),
);

// handle routes
app.use("/api/v1", router);

// handle global error
app.use(errorHandler);

export default app;
