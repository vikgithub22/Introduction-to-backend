import { Router } from "express";
import { createPost,getPosts,updatePost,deletePost } from "../controllers/post.controller.js";

const router = Router();

router.route("/create").post(createPost); // route for creating a post
router.route("/all").get(getPosts); // route for getting all posts
router.route("/update/:id").put(updatePost); // route for updating a post
router.route("/delete/:id").delete(deletePost); // route for deleting a post

export default router;