import axios from "axios";

const apiUrl = "/api/notes/";

// function to send creation request
const createNote = async (noteData) => {
  const response = await axios.post(apiUrl, noteData); // sending creation request!!
  console.log("Note has been created!!");
  return response.data.data;
};

//function to get all the notes from the database
const getAllNotes = async (searchedQuery = "") => {
  const response = await axios.get(`${apiUrl}?search=${searchedQuery}`); // sending request for all the notes
  console.log("Notes have been received");
  return response.data.data;
};

const getANote = async (id) => {
  const response = await axios.get(apiUrl + id);
  console.log("The note has been retrived");
  return response.data.data;
};

// function to delete a certain notes from the database
const deleteNote = async (id) => {
  const response = await axios.delete(apiUrl + id); // sending deletion request
  console.log("Note has been deleted!!");
  return response.data.data;
};

// function to update a note
const updateNote = async (noteData, id) => {
  const response = await axios.put(apiUrl + id, noteData); // sending update request
  console.log("Note has been updated!!");
  return response.data.data;
};

const noteService = {
  createNote,
  getAllNotes,
  deleteNote,
  updateNote,
  getANote,
};

export default noteService;
