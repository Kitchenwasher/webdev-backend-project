import { Router } from "express";
import { registerUser } from "../controllers/auth.controller.js";

const router = Router();

router.route("/register").post(registerUser)
// router.route("/verify-email").post()

export default router;
