import express from "express";
import { markAttendanceController, getAllAttendanceController, getAttendanceController, updateAttendanceController, deleteAttendanceController, getAttendancePercentageController, getAttendanceByDateController, getLowAttendanceController } from "../controllers/attendanceController.js";
import protect from "../middleware/authMiddleware.js";

const attendanceRouter = express.Router();

attendanceRouter.post("/", protect, markAttendanceController);
attendanceRouter.get("/", protect, getAllAttendanceController);
attendanceRouter.get("/date",protect,getAttendanceByDateController);
attendanceRouter.get("/low",protect,getLowAttendanceController);
attendanceRouter.get("/:id", protect, getAttendanceController);
attendanceRouter.put("/:id", protect, updateAttendanceController);
attendanceRouter.delete("/:id", protect, deleteAttendanceController);
attendanceRouter.get("/percentage/:id",protect,getAttendancePercentageController);

export default attendanceRouter;