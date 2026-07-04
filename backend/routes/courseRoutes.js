import express from "express";
import { createCourseController, getAllCourseController, getCourseController, updateCourseController, deleteCourseController,getTeacherCoursesController,getStudentCoursesController,getTeacherStudentsController } from "../controllers/courseController.js";
import protect from "../middleware/authMiddleware.js";

const courseRouter = express.Router();

courseRouter.post("/", protect, createCourseController);
courseRouter.get("/", protect, getAllCourseController);
courseRouter.get("/my-courses", protect, getTeacherCoursesController);
courseRouter.get("/student-courses", protect, getStudentCoursesController);
courseRouter.get("/teacher-students", protect, getTeacherStudentsController);
courseRouter.get("/:id", protect, getCourseController);
courseRouter.put("/:id", protect, updateCourseController);
courseRouter.delete("/:id", protect, deleteCourseController);

export default courseRouter;