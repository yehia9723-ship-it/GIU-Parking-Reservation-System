import { Link } from "react-router";

function Header({ user, onLogOut }) {
  return (
    <header className="header">
      <h1>GIU Parking</h1>
      <nav>
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/spaces">Parking spaces</Link>
            {user.role === "admin" ? (
              <Link to="/admin/reservations">All reservations</Link>
            ) : (
              <Link to="/my-reservations">My reservations</Link>
            )}
            <span>Hi, {user.name}{user.role === "admin" && " (admin)"}</span>
            <button onClick={onLogOut}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
