import express from "express";
import {
    isAuthenticated,
    logout,
    signin,
    signup,
    verifyEmail,
    sendResetOtp,
    resetPassword
} from "../controllers/authController.js";

import userAuth from "../middlewares/userAuthMiddleware.js";



const authRouter = express.Router();

authRouter.post("/signup", signup)
authRouter.post("/verify-email",userAuth, verifyEmail)
authRouter.post("/signin", signin)

authRouter.post("/logout",userAuth, logout)
authRouter.get("/is-Auth",userAuth, isAuthenticated)

authRouter.post("/send-reset-otp", sendResetOtp);
authRouter.post("/reset-password", resetPassword);


export default authRouter;