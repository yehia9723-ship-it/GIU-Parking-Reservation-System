import mongoose from "mongoose";

// The shape of one parking space
const parkingSpaceSchema = new mongoose.Schema({
  spaceNumber: { type: String, required: true, unique: true, trim: true },
  location: { type: String, required: true, trim: true },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
});

// The model: our handle on the "parkingspaces" collection
const ParkingSpace = mongoose.model("ParkingSpace", parkingSpaceSchema);

export default ParkingSpace;

export async function getAllSpaces() {
  // Sorted by number: A1, A2, B1...
  return ParkingSpace.find().sort({ spaceNumber: 1 });
}

export async function getSpaceById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return ParkingSpace.findById(id);
}

export async function getSpaceByNumber(spaceNumber) {
  return ParkingSpace.findOne({ spaceNumber: spaceNumber.trim() });
}

export async function addSpace(data) {
  return ParkingSpace.create(data);
}

export async function updateSpace(id, data) {
  if (!mongoose.isValidObjectId(id)) return null;
  // new: true sends back the space after the update;
  // runValidators: true makes the enum check status on updates too
  return ParkingSpace.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function removeSpace(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return ParkingSpace.findByIdAndDelete(id);
}
