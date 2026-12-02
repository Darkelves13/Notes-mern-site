import mongoose from "mongoose";

// function to create schema
const noteSchema = new mongoose.Schema(
  // creating a schema named noteSchema and its properties
  {
    title: {
      type: String,
      required: [true, "Please add a title!!"],
    },
    description: {
      type: String,
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Mongoose will automatically add 'createdAt' and 'updatedAt' fields!
  },
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
