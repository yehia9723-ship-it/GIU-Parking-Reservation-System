import {
  getReservationsByUser,
  getAllReservations,
  getReservationById,
  findOverlap,
  addReservation,
  setReservationStatus,
} from "../models/Reservation.js";
import { getSpaceById } from "../models/ParkingSpace.js";

// POST /api/reservations — use case 4
// Body: { parkingSpace, date: "2026-12-10", startTime: "09:00", endTime: "11:00" }
export async function handleCreate(req, res) {
  const { parkingSpace, date, startTime, endTime } = req.body || {};
  if (!parkingSpace || !date || !startTime || !endTime) {
    return res.status(400).json({ error: "parkingSpace, date, startTime and endTime are required" });
  }
  // "09:00" and "11:00" compare correctly as text
  if (startTime >= endTime) {
    return res.status(400).json({ error: "The end time must be after the start time" });
  }
  // Today as "2026-12-06": "2026-12-05" comes before it, so it's in the past
  const today = new Date().toISOString().slice(0, 10);
  if (date < today) {
    return res.status(400).json({ error: "You can't reserve a date in the past" });
  }

  const space = await getSpaceById(parkingSpace);
  if (!space) {
    return res.status(404).json({ error: "Parking space not found" });
  }
  if (space.status !== "active") {
    return res.status(400).json({ error: "This parking space is not available" });
  }

  // Already booked at that time? (pending or approved, same space, same day)
  if (await findOverlap(space._id, date, startTime, endTime)) {
    return res.status(409).json({ error: "This space is already booked at that time" });
  }

  const reservation = await addReservation({
    // The student is whoever is logged in, never what the client says
    user: req.user.id,
    parkingSpace: space._id,
    date: date,
    startTime: startTime,
    endTime: endTime,
  });
  res.status(201).json(reservation);
}

// GET /api/reservations/mine — the logged-in student's reservations
export async function handleGetMine(req, res) {
  res.json(await getReservationsByUser(req.user.id));
}

// PUT /api/reservations/:id/cancel — use case 5
export async function handleCancel(req, res) {
  const reservation = await getReservationById(req.params.id);
  if (!reservation) {
    return res.status(404).json({ error: "Reservation not found" });
  }
  // Logged in is not enough: it must be YOUR reservation
  if (String(reservation.user) !== req.user.id) {
    return res.status(403).json({ error: "This is not your reservation" });
  }
  if (reservation.status !== "pending" && reservation.status !== "approved") {
    return res.status(400).json({ error: `A ${reservation.status} reservation can't be cancelled` });
  }
  res.json(await setReservationStatus(req.params.id, "cancelled"));
}

// GET /api/reservations — every reservation, for the administrator
export async function handleGetAll(req, res) {
  res.json(await getAllReservations());
}

// PUT /api/reservations/:id/status — use case 6
// Body: { status: "approved" } or { status: "rejected" }
export async function handleSetStatus(req, res) {
  const { status } = req.body || {};
  if (status !== "approved" && status !== "rejected") {
    return res.status(400).json({ error: "status must be approved or rejected" });
  }
  const reservation = await getReservationById(req.params.id);
  if (!reservation) {
    return res.status(404).json({ error: "Reservation not found" });
  }
  if (reservation.status !== "pending") {
    return res.status(400).json({ error: `This reservation is already ${reservation.status}` });
  }
  res.json(await setReservationStatus(req.params.id, status));
}
