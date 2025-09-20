import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const database = process.env.DATABASE;  

export async function dbConnection() {
  try {
    await mongoose.connect(database);
    console.log(`✅ Connected to MongoDB Cluster`);
  } catch (error) {
    console.error(`❌ Failed to connect:`, error.message);
  }
}
