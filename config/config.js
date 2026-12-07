import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });

const env = process.env.NODE_ENV || "development";
const { JWT_SECRET, MONGODB_URI } = process.env;

if (env === "production") {
    if (!MONGODB_URI) throw new Error("Set MONGODB_URI before starting the portfolio.");
    if (!JWT_SECRET || JWT_SECRET.length < 32) {
        throw new Error("Set JWT_SECRET to at least 32 characters before starting the portfolio.");
    }
}

export default {
    env,
    host: process.env.HOST || "0.0.0.0",
    port: Number(process.env.PORT || 3000),
    jwtSecret: JWT_SECRET || randomBytes(32).toString("hex"),
    mongoUri: MONGODB_URI || "mongodb://127.0.0.1:27017/Portfolio",
};
