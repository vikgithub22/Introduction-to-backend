import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

const connectToDatabase = async () => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`Connected to database: ${connection.connection.host}`);
    } catch (error) {
        console.error("Error connecting to database:", error);
        process.exit(1); // Exit the process with an error code
    }
}

export default connectToDatabase;