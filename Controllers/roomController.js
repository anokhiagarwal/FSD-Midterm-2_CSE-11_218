
const Room = require("../models/Room");

// 1. CREATE ROOM - POST
const createRoom = async (req, res) => {
    try {
        const room = await Room.create(req.body);

        res.status(201).json({
            message: "Room created successfully",
            room
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. GET ALL ROOMS - GET
const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. GET ROOM BY ID - GET
const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json(room);
    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

// 4. UPDATE ROOM - PUT
const updateRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room updated successfully",
            room
        });
    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

// 5. DELETE ROOM - DELETE
const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room deleted successfully"
        });
    } catch (error) {
        const status = error.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

module.exports = {
    createRoom,
    getRooms,
    getRoomById,
    updateRoom,
    deleteRoom
};
