// Booking Schema — Sanitized
// Actual pricing calculation, slot optimization, and conflict resolution abstracted

const BookingSchema = {
  id: "uuid",
  screen_id: "uuid (ref: screens)",
  advertiser_id: "uuid (ref: users)",
  // NOTE: actual price is computed by our pricing engine at booking time
  // Factors include time-of-day, demand, screen quality score, and more
  // This is intentionally not exposed
  status: "enum: pending | confirmed | active | completed | cancelled",
  start_date: "date",
  end_date: "date",
  creative_url: "string (asset URL)",
  proof_of_play: {
    // Simplified — actual PoP system uses device heartbeats + video verification
    total_plays: "integer",
    verified_plays: "integer",
  },
  created_at: "timestamp",
  updated_at: "timestamp",
};

module.exports = BookingSchema;
