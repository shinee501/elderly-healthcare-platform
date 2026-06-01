const express = require("express");

const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {
  createPatient,
  getPatients
} = require("../controllers/patientController");

router.post(
  "/",
  protect,
  createPatient
);

router.get(
  "/",
  protect,
  getPatients
);

module.exports = router;