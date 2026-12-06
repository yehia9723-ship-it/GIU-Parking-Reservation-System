import { useState, useEffect } from "react";
import { Link } from "react-router";
import StatusBadge from "../components/StatusBadge.jsx";
import { getSpaces, removeSpace } from "../api/parkingSpaces.js";

// Every parking space.
// Students: Reserve on active spaces (use case 4).
// Admins: Add (use case 2), Edit and Delete (use case 3).
function SpacesPage({ user }) {
  // Empty until the API answers
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Once, when the page opens: ask the API for the spaces
  useEffect(() => {
    getSpaces()
      .then((data) => setSpaces(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, []);

  async function deleteSpace(space) {
    try {
      await removeSpace(space._id); // gone from MongoDB
      // A new array: every space but that one
      setSpaces(spaces.filter((s) => s._id !== space._id));
      setMessage(`Space ${space.spaceNumber} was deleted.`);
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  // Until the API answers, show only this
  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  const isAdmin = user.role === "admin";

  // One card per space
  const cards = spaces.map((space) => (
    <div className="card" key={space._id}>
      <h2>Space {space.spaceNumber}</h2>
      <p>{space.location}</p>
      <p><StatusBadge status={space.status} /></p>
      {isAdmin && (
        <>
          <Link className="button" to={`/spaces/${space._id}/edit`}>Edit</Link>
          <button onClick={() => deleteSpace(space)}>Delete</button>
        </>
      )}
      {!isAdmin && space.status === "active" && (
        <Link className="button" to={`/reserve/${space._id}`}>Reserve</Link>
      )}
    </div>
  ));

  return (
    <>
      <div className="toolbar">
        <h2>Parking spaces</h2>
        {isAdmin && <Link className="button primary" to="/spaces/new">+ Add a space</Link>}
      </div>
      {message && <p className="success">{message}</p>}
      {spaces.length === 0 && <p className="page">No parking spaces yet.</p>}
      <div className="grid">{cards}</div>
    </>
  );
}

export default SpacesPage;
