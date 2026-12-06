import StatusBadge from "./StatusBadge.jsx";

// One reservation. The page puts its own buttons inside (children).
function ReservationCard({ reservation, showUser, children }) {
  const space = reservation.parkingSpace; // null if the space was deleted
  // The date arrives as "2026-12-10T00:00:00.000Z": keep "2026-12-10"
  const day = reservation.date.slice(0, 10);

  return (
    <div className="card">
      <h2>{space ? `Space ${space.spaceNumber}` : "Deleted space"}</h2>
      {space && <p>{space.location}</p>}
      <p>{day}, {reservation.startTime} to {reservation.endTime}</p>
      {showUser && reservation.user && (
        <p>By {reservation.user.name} ({reservation.user.email})</p>
      )}
      <p><StatusBadge status={reservation.status} /></p>
      {children}
    </div>
  );
}

export default ReservationCard;
