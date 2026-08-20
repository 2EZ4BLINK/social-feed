import express from "express";
import {
  addPost,
  editPost,
  getPostById,
  getPosts,
} from "../controllers/postController.js";
import { validatePost } from "../middleware/validatePost.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPostById);

router.post("/", validatePost, addPost);
router.patch("/:id", editPost);

export default router;
