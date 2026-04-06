module.exports = {
  port: process.env.PORT || 4000,
  // Database config abstracted — uses PostgreSQL in production
  // Connection pooling, read replicas, and migration strategy not exposed
  db: {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    name: process.env.DB_NAME || "screenvault_dev",
  },
  // JWT config abstracted
  jwt: {
    // secret, expiry, refresh strategy not exposed
  },
  // Redis config for caching & rate limiting
  redis: {
    host: process.env.REDIS_HOST || "localhost",
    port: process.env.REDIS_PORT || 6379,
  },
};
