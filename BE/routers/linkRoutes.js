import userAuth from "../middlewares/userAuthMiddleware.js";
import express from "express"
import { sharedContent, shareLink } from "../controllers/shareController.js";


const LinkRouter = express.Router();

LinkRouter.post("/brain/share", userAuth, shareLink)
LinkRouter.get("/brain/:shareLink", userAuth, sharedContent)

export default LinkRouter