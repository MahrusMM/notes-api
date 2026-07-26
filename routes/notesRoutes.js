const express = require("express");
const router = express.Router();

const noteController = require("../controllers/noteController");
const validateNote = require("../middlewares/validation");

router.get("/", noteController.getNotes);

router.get("/:id", noteController.getNote);

router.post("/", validateNote, noteController.createNote);

router.put("/:id", validateNote, noteController.updateNote);

router.delete("/:id", noteController.deleteNote);


module.exports = router;