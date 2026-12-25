const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");

const users = [
  { username: "admin", password: process.env.ADMIN_PASSWORD || "admin123", role: "admin" },
  { username: "user", password: process.env.USER_PASSWORD || "user123", role: "user" },
];

const login = (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ username: user.username, role: user.role }, SECRET, { expiresIn: "1h" });
  res.json({ token });
};

const authenticate = (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) return res.status(401).json({ error: "Token required" });

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

const authorize = (role) => (req, res, next) => {
  if (req.user.role !== role) return res.status(403).json({ error: "Forbidden" });
  next();
};

module.exports = { login, authenticate, authorize };