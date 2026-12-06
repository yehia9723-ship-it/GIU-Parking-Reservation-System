import { Link } from "react-router";

function HomePage({ user }) {
  return (
    <div className="page">
      {/* The automatic check looks for this id: keep it */}
      <h2 id="project-name">GIU Parking Reservation System</h2>
      <p>Find and reserve a parking space on the GIU campus.</p>
      {user ? (
        <p><Link to="/dashboard">Go to your dashboard</Link></p>
      ) : (
        <p>
          <Link to="/register">Create an account</Link> or <Link to="/login">log in</Link>.
        </p>
      )}
    </div>
  );
}

export default HomePage;
