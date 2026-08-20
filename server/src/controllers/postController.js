import { createPost, fetchPostById, fetchPosts } from "../models/postModel.js";

export const addPost = async (req, res) => {
  try {
    const { user_id, content } = req.body;

    const result = await createPost(user_id, content);

    res.status(201).json({
      message: "Post created successfully",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create post",
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const result = await fetchPosts();

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get posts",
    });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await fetchPostById(id);

    if (!result) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get post",
    });
  }
};
