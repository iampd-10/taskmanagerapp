import express from "express";
import { authenticateUser } from "../middlewares/authenticateUser.js";
import {
  getAllTasks,
  createTask,
  updateEverything,
  updateSomething,
  deleteById,
  getById,
  getByName,
} from "../controllers/taskController.js";

const taskRouter = express.Router();

taskRouter.post("/create", authenticateUser, createTask);
taskRouter.get("/all", authenticateUser, getAllTasks);

taskRouter.put("/update/:id", authenticateUser, updateEverything);
taskRouter.patch("/update/:id", authenticateUser, updateSomething);

taskRouter.delete("/:id", authenticateUser, deleteById);

taskRouter.get("/:id", authenticateUser, getById);
taskRouter.get("/name/:name", authenticateUser, getByName);

export default taskRouter;
