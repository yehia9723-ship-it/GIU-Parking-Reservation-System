import { useState, useEffect } from "react";
import { Link } from "react-router";
import ReservationCard from "../components/ReservationCard.jsx";
import { getMyReservations, cancelReservation } from "../api/reservations.js";

// Use case 5: a student sees their reservations, and cancels one
function MyReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyReservations()
      .then((data) => setReservations(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function cancel(id) {
    try {
      const updated = await cancelReservation(id); // now "cancelled" in MongoDB
      // A new array, with the updated reservation in place of the old one
      setReservations(reservations.map((r) => (r._id === id ? updated : r)));
    } catch (err) {
      alert(`Could not cancel it: ${err.message}`);
    }
  }

  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  if (reservations.length === 0) {
    return <p className="page">No reservations yet. <Link to="/spaces">Reserve a space</Link></p>;
  }

  const cards = reservations.map((r) => (
    <ReservationCard key={r._id} reservation={r}>
      {(r.status === "pending" || r.status === "approved") && (
        <button onClick={() => cancel(r._id)}>Cancel</button>
      )}
    </ReservationCard>
  ));

  return (
    <>
      <h2>My reservations</h2>
      <div className="grid">{cards}</div>
    </>
  );
}

export default MyReservationsPage;
