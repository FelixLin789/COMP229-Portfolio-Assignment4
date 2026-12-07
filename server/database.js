import mongoose from "mongoose";
import config from "../config/config.js";
import User from "./models/user.model.js";

let initialization;

export function connectDatabase() {
  if (!initialization || mongoose.connection.readyState === 0) {
    initialization = mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 9000,
      maxPoolSize: 5,
    }).then(async () => {
      await User.init();
    }).catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}
