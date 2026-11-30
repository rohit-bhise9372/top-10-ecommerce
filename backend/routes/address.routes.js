
const express = require("express");
const Address = require("../models/Address");

const router = express.Router();

// GET: Fetch all addresses
router.get("/", async (req, res) => {
  try {
    const addresses = await Address.find();

    res.status(200).json({
      message: "Addresses fetched successfully!",
      addresses,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching addresses.",
      error: error.message,
    });
  }
});

// POST: Add a new address
router.post("/", async (req, res) => {
  try {
    const newAddress = new Address(req.body);
    const savedAddress = await newAddress.save();

    res.status(201).json({
      message: "Address added successfully!",
      address: savedAddress,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error adding address.",
      error: error.message,
    });
  }
});

// PUT: Update an address
router.put("/:id", async (req, res) => {
  try {
    const updatedAddress = await Address.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAddress) {
      return res.status(404).json({
        message: "Address not found.",
      });
    }

    res.status(200).json({
      message: "Address updated successfully!",
      address: updatedAddress,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error updating address.",
      error: error.message,
    });
  }
});

// DELETE: Delete an address
router.delete("/:id", async (req, res) => {
  try {
    const deletedAddress = await Address.findByIdAndDelete(req.params.id);

    if (!deletedAddress) {
      return res.status(404).json({
        message: "Address not found.",
      });
    }

    res.status(200).json({
      message: "Address deleted successfully!",
    });
  } catch (error) {
    res.status(400).json({
      message: "Error deleting address.",
      error: error.message,
    });
  }
});

module.exports = router;
