const CareNote =
require("../models/CareNote");

const createCareNote =
async (req, res) => {

  try {

    const note =
      await CareNote.create(
        req.body
      );

    res.status(201).json(
      note
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getCareNotes =
async (req, res) => {

  try {

    const notes =
      await CareNote.find()
      .populate("bookingId")
      .populate("caregiverId");

    res.json(notes);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createCareNote,
  getCareNotes
};