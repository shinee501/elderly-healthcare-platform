const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({

  caregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Caregiver"
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  rating: {
    type: Number,
    required: true
  },

  review: {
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
  "Review",
  reviewSchema
);