import express from "express"
import cors from "cors"
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routers/authRoutes.js";
import contentRouter from "./routers/contentRoutes.js";
import LinkRouter from "./routers/linkRoutes.js";
import userRouter from "./routers/userRouter.js";


connectDB();

const app = express();
const port = process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5175",
    "http://localhost:5173",
    "https://brainly-1-spcw.onrender.com"
]

app.use(cors({
  origin: function (origin, callback) {


    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));

app.use("/api/v1", authRouter)
app.use("/api/v1", contentRouter)
app.use("/api/v1", LinkRouter)
app.use("/api/v1", userRouter)

app.listen(port, ()=> {
    console.log(`Server started on Port ${port}`)

})