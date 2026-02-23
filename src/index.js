import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});

import app from "./app.js";
import connectToDatabase from "./config/database.js";


const startServer = async () => {
    try {
        await connectToDatabase(); // Connect to the database first
        app.on("error", (error) => {
            console.error("Error starting the server:", error);
            throw error; // Rethrow the error to be caught by the outer catch block
        });

        app.listen(process.env.PORT, () => {
            console.log("Server is running on port: " + process.env.PORT);
        });
    } catch (error) {
        console.error("Failed to start the server:", error);
    }
}

startServer();