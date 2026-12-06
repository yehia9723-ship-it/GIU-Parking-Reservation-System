import express from "express";
import {
  handleCreate,
  handleGetMine,
  handleCancel,
  handleGetAll,
  handleSetStatus,
} from "../controllers/reservationController.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// A logged-in student
router.post("/", requireAuth, handleCreate);
router.get("/mine", requireAuth, handleGetMine);
router.put("/:id/cancel", requireAuth, handleCancel);

// An administrator
router.get("/", requireAuth, requireAdmin, handleGetAll);
router.put("/:id/status", requireAuth, requireAdmin, handleSetStatus);

export default router;
