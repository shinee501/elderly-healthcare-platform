const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient"
  },
  caregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Caregiver"
  },
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service"
  },
  bookingDate: Date,
  status: {
    type: String,
    default: "Pending"
  },
  amount: {
    type: Number,
    default: 500
  }
});

module.exports =
mongoose.model("Booking", bookingSchema);