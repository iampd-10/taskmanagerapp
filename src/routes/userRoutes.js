import express from "express";
import { 
  loginUser, 
  registerUser, 
  updateUser, 
  updateSpecificUser, 
  logoutUser, 
  deleteUser 
} from "../controllers/userController.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { verifyController } from "../controllers/verifyController.js";

const userRouter = express.Router();

// Auth routes
userRouter.post("/register", registerUser);   // register
userRouter.get("/verify", verifyToken, verifyController);   // verify email
userRouter.post("/login", loginUser);     // login
userRouter.put("/update", updateUser);            // update full profile
userRouter.patch("/update", updateSpecificUser);  // update only some fields
userRouter.post("/logout", logoutUser);           // logout
userRouter.delete("/delete", deleteUser);         // delete user

export default userRouter;
