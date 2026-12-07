import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import User from "../server/models/user.model.js";

test("new account passwords use distinct salts and verify correctly", () => {
  const first = new User({ password: "local-test-password" });
  const second = new User({ password: "local-test-password" });
  assert.match(first.hashed_password, /^scrypt:/);
  assert.notEqual(first.hashed_password, second.hashed_password);
  assert.equal(first.authenticate("local-test-password"), true);
  assert.equal(first.authenticate("incorrect"), false);
});

test("an existing account can still verify an older password hash", () => {
  const salt = "legacy-test-salt";
  const password = "legacy-test-password";
  const hashedPassword = createHmac("sha1", salt).update(password).digest("hex");
  const user = new User({ salt, hashed_password: hashedPassword });
  assert.equal(user.authenticate(password), true);
  assert.equal(user.authenticate("incorrect"), false);
});
