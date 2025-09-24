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

userRouter.post("/register", registerUser);   
userRouter.get("/verify", verifyToken, verifyController); 
userRouter.post("/login", loginUser);     
userRouter.put("/update", updateUser);            
userRouter.patch("/update", updateSpecificUser); 
userRouter.post("/logout", logoutUser);           
userRouter.delete("/delete", deleteUser);         

export default userRouter;
