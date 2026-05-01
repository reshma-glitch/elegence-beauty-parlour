const express = require("express");
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  deleteBooking,
} = require("../controllers/bookingController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings);
router.get("/", protect, isAdmin, getAllBookings);
router.delete("/:id", protect, isAdmin, deleteBooking);

module.exports = router;
