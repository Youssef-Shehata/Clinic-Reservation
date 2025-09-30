import express from "express";
import doctorRoutes from "./api/routes/doctorRoutes.js";
import branchRoutes from "./api/routes/branchRoutes.js";
import sessionRoutes from "./api/routes/sessionRoutes.js";
import healthRoutes from "./api/routes/healthRoutes.js";
import reservationRoutes from "./api/routes/reservationRoutes.js";
import cors from "cors";
import "dotenv/config";
import expressWinston from "express-winston";
import logger from "./utils/logger.js";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import rateLimit from "express-rate-limit";

import workinghoursRoutes from "./api/routes/workinghoursRoutes.js";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Clinic Reservation API",
      version: "1.0.0",
      description: "API for managing clinic reservations",
    },
    servers: [
      {
        url: "http://localhost:8080",
      },
    ],
  },
  apis: ["./api/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const app = express();

const allowedOrigins = [process.env.FRONTURL, "http://localhost:3000"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.options("*", cors());

app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

app.use(
  expressWinston.logger({
    winstonInstance: logger,
    meta: true,
    msg: "HTTP {{req.method}} {{req.url}}",
    expressFormat: true,
    colorize: false,
    ignoreRoute: function (req, res) {
      return false;
    },
  }),
);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/doctors", doctorRoutes);
app.use("/health", healthRoutes);
app.use("/branches", branchRoutes);
app.use("/sessions", sessionRoutes);
app.use("/workinghours", workinghoursRoutes);
app.use("/reservations", reservationRoutes);

app.use(
  expressWinston.errorLogger({
    winstonInstance: logger,
  }),
);

app.use((err, req, res, next) => {
  logger.error("Unhandled error", { error: err.message, stack: err.stack });
  res.status(500).json({ error: "Internal Server Error" });
});

export default app;
