import userAuth from "../middlewares/userAuthMiddleware.js";
import express from "express";
import { sharedContent, shareLink } from "../controllers/shareController.js";

const LinkRouter = express.Router();

// Create or update share link (Login Required)
LinkRouter.post("/brain/share", userAuth, shareLink);

// View shared content (Public)
LinkRouter.get("/brain/:shareLink", sharedContent);

export default LinkRouter;