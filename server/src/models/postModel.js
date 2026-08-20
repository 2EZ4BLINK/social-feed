import db from "../config/db.js";

export const createPost = async (userId, content) => {
  const [result] = await db.query(
    "INSERT INTO posts (user_id, content) VALUES (?,?)",
    [userId, content],
  );

  return result;
};

export const fetchPosts = async () => {
  const [rows] = await db.query("SELECT * FROM posts ORDER BY created_at DESC");

  return rows;
};

export const fetchPostById = async (id) => {
  const [rows] = await db.query("SELECT * FROM posts WHERE id = ?", [id]);

  return rows[0];
};

export const updatePost = async (id, content) => {
  const [result] = await db.query("UPDATE posts SET content = ? WHERE id = ?", [
    content,
    id,
  ]);

  return result;
};

export const deletePost = async (id) => {
  const [result] = await db.query("DELETE FROM posts WHERE id = ?", [id]);

  return result;
};
