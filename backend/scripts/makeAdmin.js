// Makes an existing user an administrator.
// Register the account in the app first, then, in backend/:
//   npm run make-admin -- you@example.com
// Then log out and log in again: the new token carries role "admin".
import mongoose from "mongoose";
import { connectDB } from "../db.js";
import { makeAdmin } from "../models/User.js";

const email = process.argv[2];
if (!email) {
  console.log("Usage: npm run make-admin -- you@example.com");
  process.exit(1);
}

await connectDB();
const user = await makeAdmin(email);
if (user) {
  console.log(`${user.name} is now an admin. Log out and log in again.`);
} else {
  console.log(`No user with the email ${email}: register it in the app first`);
}
await mongoose.disconnect();
