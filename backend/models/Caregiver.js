const mongoose = require("mongoose");

const caregiverSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  qualification: String,
  experience: String,
  serviceArea: String,
  availability: Boolean,
  rating: {
    type: Number,
    default: 5
  },
  verified: {
    type: Boolean,
    default: false
  }
});

module.exports =
mongoose.model("Caregiver", caregiverSchema);