import {
  createUser,
  fetchUsers,
  fetchUserById,
  updateUser,
  deleteUser,
  getUserByEmail,
} from "../models/userModel.js";
import bcrypt from "bcrypt";

export const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await createUser(name, email, hashedPassword);

    res.status(201).json({
      message: "User created successfully",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create user",
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const result = await fetchUsers();

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed getting users",
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await fetchUserById(id);

    if (!result) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed getting user",
    });
  }
};

export const editUser = async (req, res) => {
  try {
    const { id } = req.params;

    const existingUser = await fetchUserById(id);

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const name = req.body.name ?? existingUser.name;
    const email = req.body.email ?? existingUser.email;

    if (email !== existingUser.email) {
      const userWithEmail = await getUserByEmail(email);

      if (userWithEmail) {
        return res.status(409).json({
          message: "Email already exists",
        });
      }
    }

    await updateUser(id, name, email);

    res.status(200).json({
      message: "User updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update user",
    });
  }
};

export const removeUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteUser(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Successfully deleted user",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete user",
    });
  }
};
