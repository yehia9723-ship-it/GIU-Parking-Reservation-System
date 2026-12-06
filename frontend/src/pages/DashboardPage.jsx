import { Link } from "react-router";

// Use case 1 ends here: the user's dashboard, with their name
function DashboardPage({ user }) {
  return (
    <div className="page">
      <h2>Welcome, {user.name}</h2>
      {user.role === "admin" ? (
        <ul className="links">
          <li><Link to="/spaces/new">Add a parking space</Link></li>
          <li><Link to="/spaces">Edit or delete parking spaces</Link></li>
          <li><Link to="/admin/reservations">Approve or reject reservations</Link></li>
        </ul>
      ) : (
        <ul className="links">
          <li><Link to="/spaces">Reserve a parking space</Link></li>
          <li><Link to="/my-reservations">See or cancel my reservations</Link></li>
        </ul>
      )}
    </div>
  );
}

export default DashboardPage;
