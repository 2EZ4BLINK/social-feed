import db from "../config/db.js";

export const createPost = async (userId, content) => {
  const [result] = await db.query(
    "INSERT INTO posts (user_id, content) VALUES (?,?)",
    [userId, content],
  );

  return result;
};
