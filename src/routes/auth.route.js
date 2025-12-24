import express from 'express'
import authController from '../controllers/auth.controller.js';
import { userSchema } from '../libs/schemas/user.js';
import validate from '../middlewares/validator.js';
import { forgetPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from '../libs/schemas/auth.js';

const router=express.Router();

router.post("/login",validate(loginSchema),authController.login);
router.post("/register",validate(registerSchema),authController.register);
router.post("/forgot-password",validate(forgetPasswordSchema),authController.forgotPassword);
router.post("/reset-password",validate(resetPasswordSchema),authController.resetPassword);
export default router;