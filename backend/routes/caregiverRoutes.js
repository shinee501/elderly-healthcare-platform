const express = require("express");

const router = express.Router();

const {
  createCaregiver,
  getCaregivers,
  verifyCaregiver
} = require("../controllers/caregiverController");

router.post(
  "/",
  createCaregiver
);

router.get(
  "/",
  getCaregivers
);

router.put(
  "/verify/:id",
  verifyCaregiver
);

module.exports = router;