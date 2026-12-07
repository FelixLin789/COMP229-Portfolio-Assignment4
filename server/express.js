import { existsSync } from "node:fs";
import { join } from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";

export default function createApp({ clientDirectory } = {}) {
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(compress());
  app.use(helmet());
  app.use(cors());

  app.use(["/api", "/auth"], (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });

  app.get("/api/health", (_req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ status: ready ? "ok" : "unavailable" });
  });

  app.use("/", userRoutes);
  app.use("/", authRoutes);
  app.use("/", contactRoutes);
  app.use("/", projectRoutes);
  app.use("/", qualificationRoutes);

  app.use(["/api", "/auth"], (_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });

  const indexFile = clientDirectory && join(clientDirectory, "index.html");
  if (indexFile && existsSync(indexFile)) {
    app.use("/assets", express.static(join(clientDirectory, "assets"), {
      immutable: true,
      maxAge: "1y",
    }));
    app.use(express.static(clientDirectory, { index: false }));
    app.get(/^[^.]*$/, (_req, res) => res.sendFile(indexFile));
  } else {
    app.get("/", (_req, res) => res.json({ message: "Welcome to My Portfolio application." }));
  }

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.name === "UnauthorizedError") {
      return res.status(401).json({ error: "Authentication required." });
    }
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error("Request failed (%s).", err.name);
    return res.status(status).json({ error: "The request could not be completed." });
  });

  return app;
}
