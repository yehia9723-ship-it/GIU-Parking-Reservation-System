const API = "http://localhost:3000/api/parking-spaces";

// "Bearer <token>": who is asking. Saved in the browser at login
function authHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

// Throws the API's own message, e.g. "Space A1 already exists"
async function check(res) {
  if (res.ok) return;
  const data = await res.json();
  throw new Error(data.error);
}

export async function getSpaces() {
  const res = await fetch(API);
  await check(res);
  return res.json();
}

export async function getSpace(id) {
  const res = await fetch(`${API}/${id}`);
  await check(res);
  return res.json();
}

// Use case 2
export async function createSpace(space) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(space),
  });
  await check(res);
  return res.json(); // the saved space, with its _id
}

// Use case 3
export async function updateSpace(id, space) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(space),
  });
  await check(res);
  return res.json();
}

// Use case 3
export async function removeSpace(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });
  await check(res);
}
