import express from "express";
import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "../controllers/parkingSpaceController.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Anyone may look
router.get("/", handleGetAll);
router.get("/:id", handleGetOne);

// Only an administrator may change: requireAuth, then requireAdmin, run first
router.post("/", requireAuth, requireAdmin, handleCreate);
router.put("/:id", requireAuth, requireAdmin, handleUpdate);
router.delete("/:id", requireAuth, requireAdmin, handleDelete);

export default router;
