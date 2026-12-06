import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import ReservationCard from "../components/ReservationCard.jsx";
import { getSpace } from "../api/parkingSpaces.js";
import { createReservation } from "../api/reservations.js";

// Use case 4: a student reserves a parking space for a date and time
function ReservePage() {
  const { spaceId } = useParams();
  const [space, setSpace] = useState(null);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(null); // the reservation the API just saved

  useEffect(() => {
    getSpace(spaceId)
      .then((data) => setSpace(data))
      .catch((err) => setError(err.message));
  }, [spaceId]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const saved = await createReservation({
        parkingSpace: spaceId,
        date: date,
        startTime: startTime,
        endTime: endTime,
      });
      // The API sends back only the space's _id: put the whole space in, for the card
      setBooked({ ...saved, parkingSpace: space });
    } catch (err) {
      setError(err.message); // e.g. "This space is already booked at that time"
    }
  }

  if (!space) {
    return error ? <p className="page error">{error}</p> : <p className="page">Loading...</p>;
  }

  // After booking: the confirmation and the booking details
  if (booked) {
    return (
      <div className="page">
        <h2>Reservation sent</h2>
        <p className="success">It is pending until an administrator approves it.</p>
        <ReservationCard reservation={booked} />
        <p><Link to="/my-reservations">See all my reservations</Link></p>
      </div>
    );
  }

  // Today as "2026-12-06": the date picker won't offer earlier days
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form className="page form" onSubmit={handleSubmit}>
      <h2>Reserve space {space.spaceNumber}</h2>
      <p>{space.location}</p>
      {error && <p className="error">{error}</p>}
      <label>
        Date
        <input type="date" value={date} min={today} required
          onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        Start time
        <input type="time" value={startTime} required
          onChange={(e) => setStartTime(e.target.value)} />
      </label>
      <label>
        End time
        <input type="time" value={endTime} required
          onChange={(e) => setEndTime(e.target.value)} />
      </label>
      <button type="submit">Reserve</button>
    </form>
  );
}

export default ReservePage;
