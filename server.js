import mongoose from "mongoose";
import config from "./config/config.js";
import { connectDatabase } from "./server/database.js";
import app from "./server/express.js";

try {
  await connectDatabase();
  console.info("Connected to MongoDB.");
  const server = app.listen(config.port, config.host, () => {
    console.info("Portfolio listening on port %s.", config.port);
  });
  server.on("error", async (error) => {
    console.error("Could not start the HTTP server (%s).", error.code || error.name);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
} catch (error) {
  console.error("Could not initialize MongoDB (%s). Check the connection configuration.", error.name);
  await mongoose.disconnect();
  process.exitCode = 1;
}
