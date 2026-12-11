import {loginUser, registerUser, getUserProfile} from "../controller/authController.js";
import express from "express";
import { isAuthenticatedUser } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", isAuthenticatedUser, getUserProfile)

export default router;