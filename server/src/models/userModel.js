import db from "../config/db.js";

export const createUser = async (name, email) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email) VALUES (?,?)",
    [name, email],
  );

  return result;
};
