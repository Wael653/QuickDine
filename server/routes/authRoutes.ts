import {Router} from "express";
import { registerUser, getMe } from "../controllers/authController.js";

const authRouter = Router();

authRouter.post('/register', registerUser);
authRouter.get('/me', getMe);