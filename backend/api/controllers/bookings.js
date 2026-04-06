// Bookings Controller — Sanitized
// Pricing engine, slot optimization, conflict detection, and billing abstracted

const { v4: uuidv4 } = require("uuid");

// Mock data
const bookings = [
  {
    id: "bk_4521",
    screen_id: "scr_001",
    advertiser_id: "usr_e5f6g7h8",
    status: "active",
    start_date: "2024-04-01",
    end_date: "2024-04-07",
    creative_url: "https://assets.screenvault.io/creatives/nike-spring-24.mp4",
    proof_of_play: { total_plays: 2184, verified_plays: 2180 },
    created_at: "2024-03-28T16:00:00Z",
  },
  {
    id: "bk_4520",
    screen_id: "scr_002",
    advertiser_id: "usr_e5f6g7h8",
    status: "active",
    start_date: "2024-04-01",
    end_date: "2024-04-14",
    creative_url: "https://assets.screenvault.io/creatives/swiggy-metro.mp4",
    proof_of_play: { total_plays: 5040, verified_plays: 5038 },
    created_at: "2024-03-25T10:00:00Z",
  },
];

exports.getBookings = (req, res) => {
  // NOTE: actual implementation includes role-scoped filtering,
  // pagination, and computed fields like total_cost, CPM, etc.
  const { screen_id, advertiser_id, status } = req.query;
  let filtered = [...bookings];
  if (screen_id) filtered = filtered.filter((b) => b.screen_id === screen_id);
  if (advertiser_id) filtered = filtered.filter((b) => b.advertiser_id === advertiser_id);
  if (status) filtered = filtered.filter((b) => b.status === status);
  res.json({ data: filtered, total: filtered.length });
};

exports.getBookingById = (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: "Booking not found" });
  res.json({ data: booking });
};

exports.createBooking = (req, res) => {
  // 🔒 PRICING ENGINE — ABSTRACTED
  //
  // In the actual system, this endpoint:
  // 1. Validates slot availability (conflict detection)
  // 2. Computes price via our dynamic pricing engine
  //    - Factors: time-of-day, day-of-week, screen quality score,
  //      demand index, advertiser tier, campaign duration
  // 3. Reserves the slot atomically
  // 4. Triggers payment flow
  // 5. Schedules creative delivery to device
  //
  // None of this logic is included in this showcase.

  const newBooking = {
    id: `bk_${uuidv4().slice(0, 6)}`,
    ...req.body,
    status: "pending",
    proof_of_play: { total_plays: 0, verified_plays: 0 },
    created_at: new Date().toISOString(),
  };
  res.status(201).json({
    data: newBooking,
    message: "Booking created — pricing computed server-side",
  });
};
