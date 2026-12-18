
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Module 1 - Room Management
app.use("/api/rooms", require("./routes/roomRoutes"));

// Module 2 - Customer Management
app.use("/api/customers", require("./routes/customerRoutes"));

// Module 3 - Booking Management
app.use("/api/bookings", require("./routes/bookingRoutes"));

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
