import cors from "cors";
import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { taskRoutes } from "./interfaces/http/routes/taskRoutes";
import { errorMiddleware } from "./interfaces/http/middleware/errorMiddleware";
import { logger } from "./shared/logger/logger";

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(
    pinoHttp({
      logger,
      customProps: (req) => ({ requestId: String(req.id ?? "") }),
    }),
  );
  app.use((req, res, next) => {
    if (req.id) {
      res.setHeader("x-request-id", String(req.id));
    }
    next();
  });

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/tasks", taskRoutes);
  app.use(errorMiddleware);

  return app;
};
