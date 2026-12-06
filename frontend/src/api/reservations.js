const API = "http://localhost:3000/api/reservations";

// "Bearer <token>": who is asking. Saved in the browser at login
function authHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

// Throws the API's own message, e.g. "This space is already booked at that time"
async function check(res) {
  if (res.ok) return;
  const data = await res.json();
  throw new Error(data.error);
}

// Use case 4
export async function createReservation(reservation) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(reservation),
  });
  await check(res);
  return res.json();
}

export async function getMyReservations() {
  const res = await fetch(`${API}/mine`, { headers: authHeader() });
  await check(res);
  return res.json();
}

// Use case 5
export async function cancelReservation(id) {
  const res = await fetch(`${API}/${id}/cancel`, {
    method: "PUT",
    headers: authHeader(),
  });
  await check(res);
  return res.json(); // the reservation, now "cancelled"
}

// Administrators
export async function getAllReservations() {
  const res = await fetch(API, { headers: authHeader() });
  await check(res);
  return res.json();
}

// Use case 6: status is "approved" or "rejected"
export async function setReservationStatus(id, status) {
  const res = await fetch(`${API}/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify({ status: status }),
  });
  await check(res);
  return res.json();
}
