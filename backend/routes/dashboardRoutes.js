import express from "express";
import { getDashboardController } from "../controllers/dashboardController.js";
import protect from "../middleware/authMiddleware.js";

const dashboardRouter = express.Router();

dashboardRouter.get("/", protect, getDashboardController);

export default dashboardRouter;