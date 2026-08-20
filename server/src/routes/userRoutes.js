import express from "express";
import {
  addUser,
  getUsers,
  getUserById,
  editUser,
  removeUser,
} from "../controllers/userController.js";
import {
  validateUser,
  validateUserUpdate,
} from "../middleware/validateUser.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);

router.post("/", validateUser, addUser);
router.patch("/:id", validateUserUpdate, editUser);

router.delete("/:id", removeUser);

export default router;
