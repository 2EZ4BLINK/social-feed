import express from "express";
import {
  addPost,
  editPost,
  getPostById,
  getPosts,
  removePost,
} from "../controllers/postController.js";
import { validatePost } from "../middleware/validatePost.js";
import { validatePostUpdate } from "../middleware/validatePostUpdate.js";
import { authenticate } from "../middleware/authenticate.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPostById);

router.post("/", authenticate, validatePost, addPost);
router.patch("/:id", authenticate, validatePostUpdate, editPost);
router.delete("/:id", authenticate, removePost);

export default router;
