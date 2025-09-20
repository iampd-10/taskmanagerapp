import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";

import dotenv from "dotenv";
dotenv.config();

const secretKey = process.env.secretKey;

//user Registration
export const registerUser = async (req, res) => {
  try {
    const { fullname, email, password, age } = req.body;
    if (!fullname || !email || !password || !age)
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    const existingUser = await userSchema.findOne({ email });
    if (existingUser)
      return res
        .status(409)
        .json({ success: false, message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new userSchema({
      fullname,
      email,
      password: hashedPassword,
      age,
    });
    const token = jwt.sign({ id: newUser._id }, secretKey, { expiresIn: "1h" });
    newUser.token = token;
    await newUser.save();
    return res
      .status(201)
      .json({ success: true, message: "User registered successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `Server error ${error.message}`,
    });
  }
};
