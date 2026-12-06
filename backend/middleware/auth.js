import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  // The header: "Authorization: Bearer eyJhbGci..."
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  try {
    // Throws if the token was changed, or has expired
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next(); // valid: on to the controller, with req.user set
  } catch {
    res.status(401).json({ error: "Log in first" });
  }
}

// One more check, after requireAuth: is this user an administrator?
export function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Only administrators can do this" });
  }
  next();
}
