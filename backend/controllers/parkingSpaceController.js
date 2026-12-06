import {
  getAllSpaces,
  getSpaceById,
  getSpaceByNumber,
  addSpace,
  updateSpace,
  removeSpace,
} from "../models/ParkingSpace.js";
import { removeReservationsForSpace } from "../models/Reservation.js";

const STATUSES = ["active", "inactive"];

// GET /api/parking-spaces  (any logged-in user)
export async function handleGetAll(req, res) {
  res.json(await getAllSpaces());
}

// GET /api/parking-spaces/:id
export async function handleGetOne(req, res) {
  const space = await getSpaceById(req.params.id);
  if (!space) {
    return res.status(404).json({ error: "Parking space not found" });
  }
  res.json(space);
}

// POST /api/parking-spaces  { spaceNumber, location, status? }  (admin) — use case 2
export async function handleCreate(req, res) {
  const { spaceNumber, location, status } = req.body || {};

  if (!spaceNumber || !location) {
    return res.status(400).json({ error: "Space number and location are required" });
  }
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: "Status must be active or inactive" });
  }
  if (await getSpaceByNumber(spaceNumber)) {
    return res.status(409).json({ error: `Space ${spaceNumber} already exists` });
  }

  const space = await addSpace({ spaceNumber, location, status });
  res.status(201).json(space);
}

// PUT /api/parking-spaces/:id  { spaceNumber, location, status }  (admin) — use case 3
export async function handleUpdate(req, res) {
  const { spaceNumber, location, status } = req.body || {};

  if (!spaceNumber || !location) {
    return res.status(400).json({ error: "Space number and location are required" });
  }
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: "Status must be active or inactive" });
  }
  // Another space with the same number? (The same space keeping its number is fine.)
  const sameNumber = await getSpaceByNumber(spaceNumber);
  if (sameNumber && String(sameNumber._id) !== req.params.id) {
    return res.status(409).json({ error: `Space ${spaceNumber} already exists` });
  }

  const space = await updateSpace(req.params.id, { spaceNumber, location, status });
  if (!space) {
    return res.status(404).json({ error: "Parking space not found" });
  }
  res.json(space);
}

// DELETE /api/parking-spaces/:id  (admin) — use case 3
export async function handleDelete(req, res) {
  const space = await removeSpace(req.params.id);
  if (!space) {
    return res.status(404).json({ error: "Parking space not found" });
  }
  await removeReservationsForSpace(space._id);
  res.status(204).end();
}
