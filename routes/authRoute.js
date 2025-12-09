import express from "express";
import { checkAuth, login, logout } from "../controllers/authController.js";

const authRouter = express.Router();

// Admin Login Post: /api/auth/login
authRouter.post("/login", login);
authRouter.get("/check-auth", checkAuth);
authRouter.post("/logout", logout);

export default authRouter;
