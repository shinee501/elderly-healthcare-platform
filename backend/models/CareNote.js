const mongoose = require("mongoose");

const careNoteSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking"
  },

  caregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Caregiver"
  },

  note: {
    type: String,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports =
mongoose.model(
  "CareNote",
  careNoteSchema
);