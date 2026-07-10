import mongoose from "mongoose";
import { env } from "../config/env.js";

export const userDB =  async () =>{
  try {
  await mongoose.connect(env.MONGO_URL)
  console.log("DB connected")
  } catch (error) {
    console.log(error)
  }
}