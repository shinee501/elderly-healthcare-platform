const Caregiver =
require("../models/Caregiver");

const createCaregiver = async (req, res) => {

  try {

    const caregiver =
      await Caregiver.create(req.body);

    res.status(201).json(caregiver);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getCaregivers = async (req, res) => {

  const caregivers =
    await Caregiver.find();

  res.json(caregivers);
};

const verifyCaregiver =
async (req, res) => {

  try {

    const caregiver =
      await Caregiver.findByIdAndUpdate(
        req.params.id,
        {
          verified: true
        },
        {
          new: true
        }
      );

    res.json(caregiver);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createCaregiver,
  getCaregivers,
  verifyCaregiver
};