// importing external package
import express from "express";

// importing internal package
import {
  createNote,
  getAllNotes,
  updateNote,
  deleteNote,
  getANote,
} from "../controllers/noteController.js";

// initializing express router
const router = express.Router();

// fetching every notes by get method and creating notes by post method
router.route("/").get(getAllNotes).post(createNote);

// Routes for URLs with an ID: /api/players/:id
router.route("/:id").put(updateNote).delete(deleteNote).get(getANote);

export default router;
