import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  // Never the password itself: a bcrypt hash of it
  password: { type: String, required: true },
  // Everyone who registers is a student; npm run make-admin makes an admin
  role: { type: String, enum: ["student", "admin"], default: "student" },
});

const User = mongoose.model("User", userSchema);

export async function addUser(data) {
  return User.create(data);
}

export async function getUserByEmail(email) {
  return User.findOne({ email: email });
}

// Used by scripts/makeAdmin.js
export async function makeAdmin(email) {
  // new: true sends back the user after the update
  return User.findOneAndUpdate({ email: email }, { role: "admin" }, { new: true });
}
