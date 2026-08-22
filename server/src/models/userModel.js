import db from "../config/db.js";

export const createUser = async (name, email, hashedPassword) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashedPassword],
  );

  return result;
};

export const fetchUsers = async () => {
  const [rows] = await db.query("SELECT * FROM users");

  return rows;
};

export const fetchUserById = async (id) => {
  const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);

  return rows[0];
};

export const updateUser = async (id, name, email) => {
  const [result] = await db.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id],
  );

  return result;
};

export const deleteUser = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);

  return result;
};

export const getUserByEmail = async (email) => {
  const [rows] = await db.query(
    `
      SELECT *
      FROM users
      WHERE email = ?
    `,
    [email],
  );

  return rows[0];
};
