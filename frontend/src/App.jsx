import { useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import SpacesPage from "./pages/SpacesPage.jsx";
import AddSpacePage from "./pages/AddSpacePage.jsx";
import EditSpacePage from "./pages/EditSpacePage.jsx";
import ReservePage from "./pages/ReservePage.jsx";
import MyReservationsPage from "./pages/MyReservationsPage.jsx";
import AdminReservationsPage from "./pages/AdminReservationsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  // Who is logged in. Kept in the browser, so a reload keeps it
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  function logIn(session) {
    localStorage.setItem("token", session.token);
    localStorage.setItem("user", JSON.stringify(session.user));
    setUser(session.user);
  }

  function logOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  // Logged out? Pages that need a user send you to log in
  const loggedIn = user !== null;
  // Only administrators: everyone else goes back to their dashboard
  const isAdmin = user !== null && user.role === "admin";

  return (
    <main>
      <Header user={user} onLogOut={logOut} />
      <Routes>
        <Route path="/" element={<HomePage user={user} />} />
        <Route path="/login" element={<LoginPage onLogIn={logIn} />} />
        <Route path="/register" element={<RegisterPage onLogIn={logIn} />} />

        {/* Any logged-in user */}
        <Route path="/dashboard" element={loggedIn ? <DashboardPage user={user} /> : <Navigate to="/login" />} />
        <Route path="/spaces" element={loggedIn ? <SpacesPage user={user} /> : <Navigate to="/login" />} />

        {/* Students: use cases 4 and 5 */}
        <Route path="/reserve/:spaceId" element={loggedIn ? <ReservePage /> : <Navigate to="/login" />} />
        <Route path="/my-reservations" element={loggedIn ? <MyReservationsPage /> : <Navigate to="/login" />} />

        {/* Administrators: use cases 2, 3 and 6 */}
        <Route path="/spaces/new" element={isAdmin ? <AddSpacePage /> : <Navigate to="/dashboard" />} />
        <Route path="/spaces/:id/edit" element={isAdmin ? <EditSpacePage /> : <Navigate to="/dashboard" />} />
        <Route path="/admin/reservations" element={isAdmin ? <AdminReservationsPage /> : <Navigate to="/dashboard" />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default App;
