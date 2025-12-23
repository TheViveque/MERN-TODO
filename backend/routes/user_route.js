import express from "express";
import { login, logout, register } from "../controller/user_controller.js";
// import cookieParser from "cookie-parser";
// 
// app.use(cookieParser());

const router = express.Router();

router.post("/signup",register)
router.post("/login",login)
router.get("/logout",logout)



export default router;