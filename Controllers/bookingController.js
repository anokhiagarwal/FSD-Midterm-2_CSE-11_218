
const Booking = require("../models/Booking");

// 1. POST - Create Booking
const createBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. GET - Get All Bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("customerId")
            .populate("roomId");

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. GET - Get Booking By ID
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("customerId")
            .populate("roomId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json(booking);

    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;

        res.status(status).json({
            message: error.message
        });
    }
};


// 4. GET - Get Bookings By Customer ID
const getBookingsByCustomer = async (req, res) => {
    try {
        const bookings = await Booking.find({
            customerId: req.params.customerId
        })
            .populate("customerId")
            .populate("roomId");

        res.status(200).json(bookings);

    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;

        res.status(status).json({
            message: error.message
        });
    }
};


// 5. PUT - Cancel Booking
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { bookingStatus: "Cancelled" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;

        res.status(status).json({
            message: error.message
        });
    }
};


module.exports = {
    createBooking,
    getBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking
};
