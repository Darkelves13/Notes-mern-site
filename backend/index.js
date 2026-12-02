// importing external packages
import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import { connectDB } from "./db.js";
import route from "./routes/noteRoutes.js";
import { errorHandler } from "./middleware/error.js";
configDotenv();

const app = express(); // initializing express app
const port = process.env.PORT || 3000; // initializing port number

app.use(cors()); // initializing cors
app.use(express.json());

//routes
app.use("/api/notes", route);

// error handleling
app.use(errorHandler);

// Initializing the express server
app.listen(port, () => {
  connectDB();
  console.log(`The server is running on http://localhost:${port}`);
});
