const Booking = require("../models/Booking");
const Service = require("../models/Service");

const createBooking = async (req, res) => {
  try {
    const { serviceId, bookingDate } = req.body;

    if (!serviceId || !bookingDate) {
      return res.status(400).json({ message: "Service and date/time are required." });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found." });
    }

    const booking = await Booking.create({
      user: req.user.id,
      service: serviceId,
      bookingDate: new Date(bookingDate),
    });

    return res.status(201).json({
      message: "Booking created successfully.",
      booking,
    });
  } catch (error) {
    return res.status(500).json({ message: "Could not create booking.", error: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("service")
      .sort({ bookingDate: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch your bookings.", error: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("service")
      .populate("user", "name email role")
      .sort({ bookingDate: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch bookings.", error: error.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }

    await Booking.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Booking deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Could not delete booking.", error: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, deleteBooking };
