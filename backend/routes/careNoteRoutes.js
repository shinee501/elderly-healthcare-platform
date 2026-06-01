const express =
require("express");

const router =
express.Router();

const {
  createCareNote,
  getCareNotes
} = require(
  "../controllers/careNoteController"
);

router.post(
  "/",
  createCareNote
);

router.get(
  "/",
  getCareNotes
);

module.exports = router;