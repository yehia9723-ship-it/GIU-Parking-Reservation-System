import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import parkingSpaceRoutes from "./routes/parkingSpaceRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";

const app = express();

// ========== MIDDLEWARE ==========
// Let our React app, on another port, read our answers
app.use(cors());
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
app.use(express.json());

// ========== ROUTES ==========
// Is the API up? Every project has this route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.send("Welcome to the GIU Parking Reservation System API");
});

app.use("/api/auth", authRoutes);
app.use("/api/parking-spaces", parkingSpaceRoutes);
app.use("/api/reservations", reservationRoutes);

// ========== START ==========
await connectDB();
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
