import express from "express";
import { addPost } from "../controllers/postController.js";
import { validatePost } from "../middleware/validatePost.js";

const router = express.Router();

router.post("/", validatePost, addPost);

export default router;
