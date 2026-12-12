import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<void> {
  const connection = await mongoose.connect(env.MONGODB_URI);
  console.info(`MongoDB connected: ${connection.connection.name}`);
}
