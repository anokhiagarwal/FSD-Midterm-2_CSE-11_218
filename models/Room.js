
const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    roomNumber: String,
    roomType: String,
    pricePerNight: Number,
    capacity: Number,
    amenities: [String],
    status: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
