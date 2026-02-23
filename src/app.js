import express from "express";


const app = express(); // create an express app

app.use(express.json()); // middleware to parse JSON request bodies

import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
// import postRouter from "./routes/post.route.js";

app.use("api/v1/users", userRouter); // use the user router for user-related routes
app.use("api/v1/posts", postRouter); // use the post router for post-related routes



export default app;