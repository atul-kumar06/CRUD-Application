import mongoose from "mongoose";
import { DataBaseName } from "../constant.js";

const connectDb = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `mongodb://127.0.0.1:27017/${DataBaseName}`,
    );

    console.log(
      `Mongo DB connected at port number ${connectionInstance.connection.host}`,
    );

    return "Data base connection successful";
  } catch (error) {
    throw new Error("Database connection failed", { cause: error });
  }
};

export default connectDb;
