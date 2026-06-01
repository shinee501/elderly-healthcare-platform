const Booking =
require("../models/Booking");

const getEarnings =
async (req, res) => {

  try {

    const bookings =
      await Booking.find({
        status: "Accepted"
      });

    const totalEarnings =
      bookings.reduce(
        (sum, booking) =>
          sum + booking.amount,
        0
      );

    res.json({

      totalBookings:
        bookings.length,

      totalEarnings

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  getEarnings
};