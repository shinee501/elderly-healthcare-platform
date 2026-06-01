const User = require("../models/User");
const Caregiver = require("../models/Caregiver");
const Booking = require("../models/Booking");
const Complaint = require("../models/Complaint");

const getAnalytics = async (req, res) => {

  try {

    const totalUsers =
      await User.countDocuments();

    const totalCaregivers =
      await Caregiver.countDocuments();

    const totalBookings =
      await Booking.countDocuments();

    const totalComplaints =
      await Complaint.countDocuments();

    const bookings =
      await Booking.find({
        status: "Accepted"
      });

    const totalRevenue =
      bookings.reduce(
        (sum, booking) =>
          sum + booking.amount,
        0
      );

    res.json({

      totalUsers,
      totalCaregivers,
      totalBookings,
      totalComplaints,
      totalRevenue

    });

  } catch (error) {

    res.status(500).json({
      message:
      error.message
    });

  }
};

module.exports = {
  getAnalytics
};