import { useState, useEffect } from "react";
import ReservationCard from "../components/ReservationCard.jsx";
import { getAllReservations, setReservationStatus } from "../api/reservations.js";

// Use case 6: an administrator approves or rejects reservation requests
function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("pending");

  useEffect(() => {
    getAllReservations()
      .then((data) => setReservations(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function changeStatus(id, status) {
    try {
      const updated = await setReservationStatus(id, status);
      setReservations(reservations.map((r) => (r._id === id ? updated : r)));
    } catch (err) {
      alert(`Could not change it: ${err.message}`);
    }
  }

  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  // "all" shows everything; otherwise only that status
  const shown = filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  const cards = shown.map((r) => (
    <ReservationCard key={r._id} reservation={r} showUser={true}>
      {r.status === "pending" && (
        <>
          <button onClick={() => changeStatus(r._id, "approved")}>Approve</button>
          <button onClick={() => changeStatus(r._id, "rejected")}>Reject</button>
        </>
      )}
    </ReservationCard>
  ));

  return (
    <>
      <div className="toolbar">
        <h2>All reservations</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
          <option value="all">All</option>
        </select>
      </div>
      {shown.length === 0 && <p className="page">Nothing here.</p>}
      <div className="grid">{cards}</div>
    </>
  );
}

export default AdminReservationsPage;
