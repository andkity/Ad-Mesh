// Users Controller — Sanitized
// Full auth flow (JWT, OAuth, role-based access) abstracted

const { v4: uuidv4 } = require("uuid");

// Mock data for demonstration
const users = [
  {
    id: "usr_a1b2c3d4",
    email: "owner@screenvault.io",
    name: "Ankit S.",
    role: "screen_owner",
    organization: "ScreenVault Demo",
    verified: true,
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "usr_e5f6g7h8",
    email: "advertiser@brand.co",
    name: "Priya M.",
    role: "advertiser",
    organization: "Brand Co.",
    verified: true,
    created_at: "2024-02-20T14:30:00Z",
  },
];

exports.getUsers = (req, res) => {
  // NOTE: actual implementation includes pagination, role filtering,
  // and scoped access based on JWT claims
  res.json({ data: users, total: users.length });
};

exports.getUserById = (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ data: user });
};

exports.createUser = (req, res) => {
  // NOTE: actual implementation includes email verification,
  // password hashing, and role assignment logic
  const newUser = {
    id: `usr_${uuidv4().slice(0, 8)}`,
    ...req.body,
    verified: false,
    created_at: new Date().toISOString(),
  };
  res.status(201).json({ data: newUser });
};
