
const express = require("express");
const router = express.Router();

const {
    createBooking,
    getBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking
} = require("../Controllers/bookingController");

// POST - Create Booking
router.post("/", createBooking);

// GET - All Bookings
router.get("/", getBookings);

// GET - Bookings By Customer ID
router.get("/customer/:customerId", getBookingsByCustomer);

// GET - Booking By ID
router.get("/:id", getBookingById);

// PUT - Cancel Booking
router.put("/:id/cancel", cancelBooking);

module.exports = router;
