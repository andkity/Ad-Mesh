// Screen Schema — Sanitized
// Actual verification pipeline, trust scoring, and quality metrics abstracted

const ScreenSchema = {
  id: "uuid",
  owner_id: "uuid (ref: users)",
  name: "string",
  type: "enum: indoor | outdoor | transit | cafe | gym | retail | airport",
  size: "string",
  resolution: "string",
  location: {
    city: "string",
    address: "string",
    lat: "float",
    lng: "float",
    pincode: "string",
  },
  audience: {
    daily_traffic: "integer",
    avg_dwell_time_minutes: "integer",
    estimated_monthly_views: "integer", // auto-calculated
  },
  connectivity: "array: [wifi, ethernet, 4g, usb]",
  operating_hours: {
    start: "string (HH:MM)",
    end: "string (HH:MM)",
    days: "array: [mon, tue, wed, thu, fri, sat, sun]",
  },
  status: "enum: pending | verified | live | paused | rejected",
  // NOTE: pricing fields, quality score, and ranking signals are NOT included
  // These are part of our proprietary marketplace engine
  created_at: "timestamp",
  updated_at: "timestamp",
};

module.exports = ScreenSchema;
