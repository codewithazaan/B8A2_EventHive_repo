import { Router } from "express";
import { authController } from "./auth.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types/type";

const router = Router();

//!Sign UP 
router.post("/signup", authController.signUpUserController)

//!log in
router.post("/login", authController.logInUserController)

export const authRouter = router;