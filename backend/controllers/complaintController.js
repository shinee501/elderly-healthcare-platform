const Complaint =
require("../models/Complaint");

const createComplaint =
async (req, res) => {

  try {

    const complaint =
      await Complaint.create(
        req.body
      );

    res.status(201).json(
      complaint
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getComplaints =
async (req, res) => {

  try {

    const complaints =
      await Complaint.find();

    res.json(
      complaints
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const resolveComplaint =
async (req, res) => {

  try {

    const complaint =
      await Complaint.findByIdAndUpdate(
        req.params.id,
        {
          status: "Resolved"
        },
        {
          new: true
        }
      );

    res.json(
      complaint
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createComplaint,
  getComplaints,
  resolveComplaint
};