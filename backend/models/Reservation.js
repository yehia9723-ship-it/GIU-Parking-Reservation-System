import mongoose from "mongoose";

// The shape of one reservation
const reservationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  parkingSpace: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSpace", required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true }, // "HH:MM", e.g. "09:30"
  endTime: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "cancelled"],
    default: "pending",
  },
});

// The model: our handle on the "reservations" collection
const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;

// A student's own reservations, newest date first.
// populate swaps the parkingSpace id for the whole parking space document.
export async function getReservationsByUser(userId) {
  return Reservation.find({ user: userId })
    .populate("parkingSpace")
    .sort({ date: -1, startTime: -1 });
}

// Every reservation, for the admin: with the student's name and email (never the password)
export async function getAllReservations() {
  return Reservation.find()
    .populate("user", "name email")
    .populate("parkingSpace")
    .sort({ date: -1, startTime: -1 });
}

export async function getReservationById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Reservation.findById(id);
}

// Is there already a pending or approved reservation for this space,
// on this date, whose times overlap startTime–endTime?
// Two time ranges overlap when each one starts before the other ends.
// "HH:MM" strings compare correctly as text: "09:00" < "10:30".
export async function findOverlap(parkingSpaceId, date, startTime, endTime) {
  return Reservation.findOne({
    parkingSpace: parkingSpaceId,
    date: date,
    status: { $in: ["pending", "approved"] },
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  });
}

export async function addReservation(data) {
  return Reservation.create(data);
}

export async function setReservationStatus(id, status) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Reservation.findByIdAndUpdate(id, { status: status }, { new: true })
    .populate("user", "name email")
    .populate("parkingSpace");
}

// When a parking space is deleted, its reservations go with it
export async function removeReservationsForSpace(parkingSpaceId) {
  return Reservation.deleteMany({ parkingSpace: parkingSpaceId });
}
