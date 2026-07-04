import express from "express"
import { createTeacherController, deleteTeacherController, getAllTeachersController, getTeacherController, updateTeacherController } from "../controllers/teacherController.js";
import protect from "../middleware/authMiddleware.js";
const teacherRouter = express.Router();

teacherRouter.post("/", protect, createTeacherController);
teacherRouter.get("/", protect, getAllTeachersController);
teacherRouter.get("/:id", protect, getTeacherController);
teacherRouter.put("/:id", protect, updateTeacherController);
teacherRouter.delete("/:id", protect, deleteTeacherController);

export default teacherRouter;
