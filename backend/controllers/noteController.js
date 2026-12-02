import asyncHandler from "express-async-handler";
import Note from "../models/notes.js";

// function to create a note in the database
export const createNote = asyncHandler(async (req, res) => {
  const newNote = await Note.create(req.body); // creating note

  // sending a success response
  res.status(200).json({
    success: true,
    message: "Note has been created!!",
    data: newNote,
  });
});

// function to get all note in the database
export const getAllNotes = asyncHandler(async (req, res) => {
  // the string searched by the user
  const { search } = req.query;

  // empty query
  let query = {};

  // if user typed something
  if (search) {
    query = {
      $or: [{ title: { $regex: search, $options: "i" } }],
    };
  }

  const allNotes = await Note.find(query);

  // sending a success response
  res.status(200).json({
    success: true,
    message: "the notes are received!!",
    data: allNotes,
  });
});

// function to get a note in the database
export const getANote = asyncHandler(async (req, res) => {
  const id = req.params.id;

  const note = await Note.findById(id);

  if (!note) {
    res.status(404);
    throw new Error("Note not found!!");
  }

  // sending a success response
  res.status(200).json({
    success: true,
    message: "The notes has been found!!",
    data: note,
  });
});

// function to update a note in the database
export const updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const updatedNotes = await Note.findByIdAndUpdate(id, req.body, {
    new: true, // returns the new data
    runValidators: true,
  });

  // sending a success response
  res.status(200).json({
    success: true,
    message: "The Note has been updated!!",
    data: updatedNotes,
  });
});

// function to delete a note in the database
export const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedNote = await Note.findByIdAndDelete(id);

  //if the desired note not found, throw an eror
  if (!deleteNote) {
    res.status(404);
    throw new Error("Note not found");
  }

  // sending a success response
  res.status(200).json({
    success: true,
    message: "The Note has been deleted!!",
  });
});
