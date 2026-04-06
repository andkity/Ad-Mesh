// User Schema — Sanitized
// Full auth, roles, and permissions system abstracted

const UserSchema = {
  id: "uuid",
  email: "string",
  name: "string",
  role: "enum: screen_owner | advertiser | admin",
  organization: "string | null",
  verified: "boolean",
  created_at: "timestamp",
  updated_at: "timestamp",
};

module.exports = UserSchema;
