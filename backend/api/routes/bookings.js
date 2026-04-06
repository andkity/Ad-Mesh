const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/bookings");

router.get("/", ctrl.getBookings);
router.get("/:id", ctrl.getBookingById);
router.post("/", ctrl.createBooking);

module.exports = router;
