import express from "express";
import {
  addPost,
  editPost,
  getPostById,
  getPosts,
  removePost,
} from "../controllers/postController.js";
import { validatePost } from "../middleware/validatePost.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPostById);

router.post("/", validatePost, addPost);
router.patch("/:id", editPost);

router.delete("/:id", removePost);

export default router;
