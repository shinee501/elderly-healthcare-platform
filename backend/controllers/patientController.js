const Patient = require("../models/Patient");

const createPatient = async (req, res) => {

  try {

    const patient =
      await Patient.create({
        ...req.body,
        userId: req.user.id
      });

    res.status(201).json(patient);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getPatients = async (req, res) => {

  const patients =
    await Patient.find();

  res.json(patients);
};

module.exports = {
  createPatient,
  getPatients
};