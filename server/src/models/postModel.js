import db from "../config/db.js";

export const createPost = async (userId, content) => {
  const [result] = await db.query(
    "INSERT INTO posts (user_id, content) VALUES (?,?)",
    [userId, content],
  );

  return result;
};

export const fetchUserById = async (id) => {
  const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);

  return rows[0];
};

export const fetchPosts = async (limit, offset) => {
  const [rows] = await db.query(
    `
        SELECT
            p.id,
            p.user_id,
            p.content,
            p.created_at,
            p.updated_at,
            u.name AS author_name
        FROM posts AS p
        LEFT JOIN users AS u
        ON p.user_id = u.id
        ORDER BY p.created_at DESC
        LIMIT ?
        OFFSET ?
    `,
    [limit, offset],
  );

  return rows;
};

export const getPostCount = async () => {
  const [rows] = await db.query("SELECT COUNT(*) AS total FROM posts");

  return rows[0].total;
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
