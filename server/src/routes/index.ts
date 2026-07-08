import type { Express } from "express";
import { Router } from "express";
import { healthRouter } from "./health";

export function registerRoutes(app: Express) {
  const apiRouter = Router();

  apiRouter.use("/health", healthRouter);

  app.use("/api/v1", apiRouter);
}

