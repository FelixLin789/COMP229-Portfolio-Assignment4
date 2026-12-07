import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";

const cookieOptions = { httpOnly: true, sameSite: "lax", secure: config.env === "production" };

const signin = async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Enter an email address and password." });
  }
  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user?.authenticate(password)) {
      return res.status(401).json({ error: "Email and password don't match." });
    }

    const token = jwt.sign(
      { _id: user._id, role: user.role },
      config.jwtSecret,
      { expiresIn: "24h" }
    );

    res.set("Cache-Control", "no-store");
    res.cookie("t", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });

    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};

const signout = (req, res) => {
  res.clearCookie("t", cookieOptions);
  return res.status(200).json({
    message: "signed out",
  });
};

const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
});

const hasAuthorization = (req, res, next) => {
  const authorized =
    req.profile &&
    req.auth &&
    (req.profile._id.toString() === req.auth._id || req.auth.role === "admin");
  if (!authorized) {
    return res.status(403).json({
      error: "User is not authorized",
    });
  }
  next();
};

const isAdmin = (req, res, next) => {
  if (!req.auth || req.auth.role !== "admin") {
    return res.status(403).json({
      error: "Admin resource! Access denied.",
    });
  }
  next();
};

export default { signin, signout, requireSignin, hasAuthorization, isAdmin };
