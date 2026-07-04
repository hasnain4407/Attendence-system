import express from "express";
import { getMeController, loginController, logoutController, registerController, updateProfileController } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js"
const router = express.Router()
router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout",logoutController);
router.get("/me",protect, getMeController);
router.put("/update-profile",protect,updateProfileController);

export default router;