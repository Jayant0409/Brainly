import express from "express";
import { content, deleteContent, getcontent } from "../controllers/contentController.js";
import userAuth from "../middlewares/userAuthMiddleware.js";



const contentRouter = express.Router();


contentRouter.post("/content", userAuth, content)
contentRouter.get("/get-Content",userAuth, getcontent)
contentRouter.delete("/delete/:contentId",userAuth, deleteContent)

export default contentRouter;