const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({

  serviceName: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  duration: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  qualification: {
    type: String,
    required: true
  }

});

module.exports =
mongoose.model(
  "Service",
  serviceSchema
);