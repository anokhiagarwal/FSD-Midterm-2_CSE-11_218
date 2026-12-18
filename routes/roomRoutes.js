
const express = require("express");
const router = express.Router();

const {
    createRoom,
    getRooms,
    getRoomById,
    updateRoom,
    deleteRoom
} = require("../Controllers/roomController");

// POST - Create room
router.post("/", createRoom);

// GET - Get all rooms
router.get("/", getRooms);

// GET - Get room by ID
router.get("/:id", getRoomById);

// PUT - Update room
router.put("/:id", updateRoom);

// DELETE - Delete room
router.delete("/:id", deleteRoom);

module.exports = router;
