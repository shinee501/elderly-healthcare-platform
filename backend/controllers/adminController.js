const User =
require("../models/User");

const Caregiver =
require("../models/Caregiver");

const Booking =
require("../models/Booking");

const getDashboardStats =
async (req, res) => {

  try {

    const users =
      await User.countDocuments();

    const caregivers =
      await Caregiver.countDocuments();

    const bookings =
      await Booking.countDocuments();

    res.json({
      users,
      caregivers,
      bookings
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  getDashboardStats
};