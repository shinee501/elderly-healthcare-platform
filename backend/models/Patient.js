const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  patientName: String,
  age: Number,
  gender: String,
  medicalNeeds: String,
  address: String
});

module.exports = mongoose.model("Patient", patientSchema);