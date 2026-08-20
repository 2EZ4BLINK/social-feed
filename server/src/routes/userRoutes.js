import express from "express";
import {
  addUser,
  getUsers,
  getUserById,
} from "../controllers/userController.js";
import { validateUser } from "../middleware/validateUser.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);

router.post("/", validateUser, addUser);

export default router;
