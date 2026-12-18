
const express = require("express");
const router = express.Router();

const {
    createCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../Controllers/customerController");

// POST - Register Customer
router.post("/", createCustomer);

// GET - All Customers
router.get("/", getCustomers);

// GET - Customer By ID
router.get("/:id", getCustomerById);

// PUT - Update Customer
router.put("/:id", updateCustomer);

// DELETE - Delete Customer
router.delete("/:id", deleteCustomer);

module.exports = router;
