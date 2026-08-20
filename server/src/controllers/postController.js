import { createPost } from "../models/postModel.js";

export const addPost = async (req, res) => {
  try {
    const { user_id, content } = req.body;

    const result = await createPost(user_id, content);

    res.status(201).json({
      message: "Post created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create post",
    });
  }
};
