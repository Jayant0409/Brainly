
import express from "express"
import userController from "../controllers/userController.js"
import userAuth from "../middlewares/userAuthMiddleware.js";


const userRouter = express.Router();
userRouter.get("/data", userAuth, userController)

export default userRouter;