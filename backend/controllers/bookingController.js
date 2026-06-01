const Booking = require("../models/Booking");
const Notification = require("../models/Notification");

// Create Booking
const createBooking = async (req, res) => {

  try {

    const booking =
      await Booking.create(req.body);

    await Notification.create({
      message: "New Booking Created"
    });

    res.status(201).json(booking);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

// Get All Bookings
const getBookings = async (req, res) => {

  try {

    const bookings =
      await Booking.find();

    res.json(bookings);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

// Update Booking Status
const updateBookingStatus = async (req, res) => {

  try {

    const booking =
      await Booking.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status
        },
        {
          new: true
        }
      );

    await Notification.create({
      message: `Booking ${req.body.status}`
    });

    res.json(booking);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createBooking,
  getBookings,
  updateBookingStatus
};