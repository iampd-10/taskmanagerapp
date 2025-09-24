import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";
import sendVerificationEmail from "../services/emailVerification.js";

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
    await sendVerificationEmail(token, email, fullname, password);
    await newUser.save();
    console.log(`✅ New user registered: ${email} and name is ${fullname} `);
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

//user Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`Login attempt for email: ${email} with password: ${password}`);
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    const user = await userSchema.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const userLoginstatus = await userSchema.findOneAndUpdate(
      { email },
      { isLoggedIn: true }
    );
    await userLoginstatus.save();
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log(`❌ Invalid password attempt for user: ${email}`);
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }
    if (!user.isVerified) {
      console.log(`❌ Email not verified for user: ${email}`);
      return res
        .status(403)
        .json({ success: false, message: "Email not verified" });
    }
    const accessToken = jwt.sign({ id: user._id }, secretKey, {
      expiresIn: "1h",
    });
    console.log(`✅ User logged in successfully: ${email}`);

    const refreshToken = jwt.sign({ id: user._id }, secretKey, {
      expiresIn: "7d",
    });
    await user.save();
    const {
      password: userPassword,
      token,
      ...userWithoutSensitive
    } = user.toObject();
    console.log(`This is user without sensitive info:`, userWithoutSensitive);
    console.log(`✅User logged in successfully: ${email}`);
    return res.status(200).json({
      success: true,
      message: `Login successful. Welcome ${user.fullname}`,
      accessToken,
      refreshToken,
      user: userWithoutSensitive,
    });
  } catch (error) {
    console.log(`❌ Error in user login: ${error.message}`);
    return res.status(500).json({
      success: false,
      message: `Server error ${error.message}`,
    });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const deletedUser = await userSchema.findOneAndDelete({ email });

    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: `Server error ${error.message}` });
  }
};

export const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await userSchema.findOneAndUpdate(
      { email },
      { isLoggedIn: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User logged out successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: `Server error ${error.message}` });
  }
};
export const updateSpecificUser = async (req, res) => {
  try {
    const { email, ...updateData } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const updatedUser = await userSchema.findOneAndUpdate(
      { email },
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password -token");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User fields updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: `Server error ${error.message}` });
  }
};
export const updateUser = async (req, res) => {
  try {
    const { email, fullname, age } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const updatedUser = await userSchema.findOneAndUpdate(
      { email },
      { fullname, age },
      { new: true, runValidators: true }
    ).select("-password -token");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: `Server error ${error.message}` });
  }
};
