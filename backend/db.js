// importing external packages
import mongoose from "mongoose";

// database connection function
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI); // initializing connection

    console.log("Database connected successfully: ", conn.connection.host);
  } catch (error) {
    console.log("Connection failed: ", error.message);

    process.exit(1); // procced to crash the server
  }
};
