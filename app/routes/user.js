import express from "express";
import { signup, login } from "../controllers/user.js";
import {
  validateSignUpRequest,
  validateLoginRequest,
} from "../middlewares/validateSignUpRequest.js";

const router = express.Router();

router.post("/signup", validateSignUpRequest, signup);
router.post("/login", validateLoginRequest, login);

export default router;
