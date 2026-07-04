import express from "express";
import { createStudentController, getAllStudentsController, getStudentController, updateStudentController, deleteStudentController, searchStudentController } from "../controllers/studentController.js";
import protect from "../middleware/authMiddleware.js";

const studentRouter = express.Router();

studentRouter.post("/", protect, createStudentController);
studentRouter.get("/", protect, getAllStudentsController);
studentRouter.get("/search",protect,searchStudentController);
studentRouter.get("/:id", protect, getStudentController);
studentRouter.put("/:id", protect, updateStudentController);
studentRouter.delete("/:id", protect, deleteStudentController);
studentRouter.get("/search",protect,searchStudentController);

export default studentRouter;