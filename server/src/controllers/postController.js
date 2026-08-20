import {
  createPost,
  deletePost,
  fetchPostById,
  fetchPosts,
  updatePost,
} from "../models/postModel.js";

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

export const editPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, content } = req.body;

    const existingPost = await fetchPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (existingPost.user_id !== user_id) {
      return res.status(403).json({
        message: "You are not allowed to update this post",
      });
    }

    await updatePost(id, content);

    res.status(200).json({
      message: "Post updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update post",
    });
  }
};

export const removePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id } = req.body;

    const existingPost = await fetchPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (existingPost.user_id !== user_id) {
      return res.status(403).json({
        message: "You are not allowed to delete this post",
      });
    }

    await deletePost(id);

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete post",
    });
  }
};
