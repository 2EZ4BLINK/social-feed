import {
  createPost,
  deletePost,
  fetchPostById,
  fetchPosts,
  getPostCount,
  updatePost,
} from "../models/postModel.js";
import { fetchUserById } from "../models/userModel.js";

export const addPost = async (req, res) => {
  try {
    const userId = req.user.id;
    const { content } = req.body;

    const user = await fetchUserById(user_id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const result = await createPost(userId, content);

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
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1
    ) {
      return res.status(400).json({
        message: "Page and limit must be positive integers.",
      });
    }

    const offset = (page - 1) * limit;

    const result = await fetchPosts(limit, offset);
    const totalPosts = await getPostCount();

    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      data: result,
      pagination: {
        page,
        limit,
        totalPosts,
        totalPages,
      },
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
    const userId = req.user.id;
    const { content } = req.body;

    const existingPost = await fetchPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (existingPost.user_id !== userId) {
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
    const userId = req.user.id;

    const existingPost = await fetchPostById(id);

    if (!existingPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (existingPost.user_id !== userId) {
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
