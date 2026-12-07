import User from "../models/user.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";

const create = async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Enter a name, email address and password." });
  }
  try {
    const user = new User({ name, email, password, role: "user" });
    await user.save();
    return res.status(201).json({ message: "Successfully signed up!" });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const list = async (req, res) => {
  try {
    let users = await User.find().select("name email role updated created");
    res.json(users);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};
const userByID = async (req, res, next, id) => {
  try {
    let user = await User.findById(id);
    if (!user)
      return res.status(404).json({
        error: "User not found",
      });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve user",
    });
  }
};
const read = (req, res) => {
  req.profile.hashed_password = undefined;
  req.profile.salt = undefined;
  return res.json(req.profile);
};
const update = async (req, res) => {
  try {
    const user = req.profile;
    const input = req.body ?? {};
    for (const field of ["name", "email", "password"]) {
      if (!Object.hasOwn(input, field)) continue;
      if (typeof input[field] !== "string") {
        return res.status(400).json({ error: "Name, email address and password must be text." });
      }
      user[field] = input[field];
    }
    user.updated = Date.now();
    await user.save();
    user.hashed_password = undefined;
    user.salt = undefined;
    res.json(user);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};
// DELETE /api/users/:userId — remove one user
const remove = async (req, res) => {
  try {
    const user = req.profile;
    await user.deleteOne();
    user.hashed_password = undefined;
    user.salt = undefined;
    return res.json({ message: "User deleted", user });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE /api/users — remove all users
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: `${result.deletedCount} user(s) deleted` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, userByID, read, list, remove, removeAll, update };
