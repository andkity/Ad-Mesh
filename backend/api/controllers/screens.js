// Screens Controller — Sanitized
// Verification pipeline, trust scoring, ranking, and quality metrics abstracted

const { v4: uuidv4 } = require("uuid");

// Mock data
const screens = [
  {
    id: "scr_001",
    owner_id: "usr_a1b2c3d4",
    name: "Mall of India Atrium",
    type: "indoor",
    size: '85" LCD',
    resolution: "4K",
    location: { city: "Noida", lat: 28.5672, lng: 77.321, pincode: "201301" },
    audience: { daily_traffic: 12000, avg_dwell_time_minutes: 45, estimated_monthly_views: 890000 },
    connectivity: ["wifi", "ethernet"],
    status: "live",
    created_at: "2024-03-01T09:00:00Z",
  },
  {
    id: "scr_002",
    owner_id: "usr_a1b2c3d4",
    name: "Metro Station Hub",
    type: "transit",
    size: '65" OLED',
    resolution: "Full HD",
    location: { city: "Delhi", lat: 28.6139, lng: 77.209, pincode: "110001" },
    audience: { daily_traffic: 60000, avg_dwell_time_minutes: 8, estimated_monthly_views: 1800000 },
    connectivity: ["4g", "ethernet"],
    status: "live",
    created_at: "2024-03-15T11:30:00Z",
  },
];

exports.getScreens = (req, res) => {
  // NOTE: actual implementation includes geo-search, type filtering,
  // availability windows, and quality-based ranking
  // The ranking algorithm is proprietary
  const { city, type, status } = req.query;
  let filtered = [...screens];
  if (city) filtered = filtered.filter((s) => s.location.city.toLowerCase() === city.toLowerCase());
  if (type) filtered = filtered.filter((s) => s.type === type);
  if (status) filtered = filtered.filter((s) => s.status === status);
  res.json({ data: filtered, total: filtered.length });
};

exports.getScreenById = (req, res) => {
  const screen = screens.find((s) => s.id === req.params.id);
  if (!screen) return res.status(404).json({ error: "Screen not found" });
  // NOTE: actual response includes computed fields like quality_score,
  // demand_index, and recommended_price — all abstracted
  res.json({ data: screen });
};

exports.createScreen = (req, res) => {
  // NOTE: actual implementation triggers verification pipeline:
  // 1. Image analysis for screen type validation
  // 2. Location verification
  // 3. Audience estimation model
  // 4. Trust score assignment
  // All abstracted from this showcase
  const newScreen = {
    id: `scr_${uuidv4().slice(0, 6)}`,
    ...req.body,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  res.status(201).json({ data: newScreen, message: "Screen submitted for verification" });
};

exports.updateScreen = (req, res) => {
  const screen = screens.find((s) => s.id === req.params.id);
  if (!screen) return res.status(404).json({ error: "Screen not found" });
  res.json({ data: { ...screen, ...req.body }, message: "Screen updated" });
};
