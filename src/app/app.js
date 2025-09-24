import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "../config/dbconnection.js";
import userRouter from "../routes/userRoutes.js";
import taskRouter from "../routes/taskRoutes.js";
import cors from "cors";
dotenv.config();

const app = express();
dbConnection();

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running 🚀",
  });
});

app.use(express.json());

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use("/user", userRouter);
app.use("/task", taskRouter);

export default app;
