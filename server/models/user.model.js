import mongoose from "mongoose";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

function hashPassword(password, salt) {
  return "scrypt:" + scryptSync(password, salt, 64).toString("hex");
}
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required",
  },
  email: {
    type: String,
    trim: true,
    unique: "Email already exists",
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: {
    type: Date,
    default: Date.now,
  },
  hashed_password: {
    type: String,
    required: "Password is required",
  },
  salt: String,
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});
UserSchema.virtual("password")
  .set(function (password) {
    this._password = password;
    this.salt = randomBytes(16).toString("hex");
    this.hashed_password = password ? hashPassword(password, this.salt) : "";
  })
  .get(function () {
    return this._password;
  });
UserSchema.path("hashed_password").validate(function (v) {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters.");
  }
  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
}, null);

UserSchema.methods = {
  authenticate: function (password) {
    if (!password || !this.salt || !this.hashed_password) return false;
    // Accounts created before the release use an unprefixed HMAC hash.
    const hash = this.hashed_password.startsWith("scrypt:")
      ? hashPassword(password, this.salt)
      : createHmac("sha1", this.salt).update(password).digest("hex");
    const expected = Buffer.from(this.hashed_password);
    const actual = Buffer.from(hash);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  },
};

export default mongoose.model("User", UserSchema);
