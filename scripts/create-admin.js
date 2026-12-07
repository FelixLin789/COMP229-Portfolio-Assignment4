import "../config/load-local-env.js";
import mongoose from "mongoose";
import config from "../config/config.js";
import User from "../server/models/user.model.js";

const email = process.env.PORTFOLIO_ADMIN_EMAIL?.trim();
const password = process.env.PORTFOLIO_ADMIN_PASSWORD;

if (!email || !password || password.length < 12) {
  console.error("Set PORTFOLIO_ADMIN_EMAIL and a PORTFOLIO_ADMIN_PASSWORD of at least 12 characters.");
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 10000 });
    await User.init();
    if (await User.exists({ email })) {
      console.error("An account already uses that email address.");
      process.exitCode = 1;
    } else {
      await User.create({ name: "Portfolio Admin", email, password, role: "admin" });
      console.info("Portfolio administrator account created.");
    }
  } catch (error) {
    console.error("Could not create the administrator account (%s).", error.name);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
