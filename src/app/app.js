import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "../config/dbconnection.js";
import userRouter from "../routes/userRoutes.js";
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

app.use("/user", userRouter);

export default app;
