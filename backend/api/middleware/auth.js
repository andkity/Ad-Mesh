// Authentication Middleware — Sanitized
// Full JWT validation, role-based access control, and rate limiting abstracted

/**
 * Placeholder auth middleware.
 * In the actual system, this:
 * 1. Validates JWT token from Authorization header
 * 2. Decodes actor_type and actor_id from claims
 * 3. Enforces role-based access (owner, advertiser, admin)
 * 4. Applies rate limiting per actor
 * 5. Logs access for audit trail
 */
const authenticate = (req, res, next) => {
  // Showcase mode — skip auth
  req.user = {
    id: "usr_a1b2c3d4",
    role: "screen_owner",
    email: "demo@screenvault.io",
  };
  next();
};

/**
 * Role guard — restricts route access to specific roles
 * Usage: authorize("admin", "screen_owner")
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
