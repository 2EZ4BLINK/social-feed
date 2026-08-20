import express from "express";
import { addUser } from "../controllers/userController.js";
import { validateUser } from "../middleware/validateUser.js";

const router = express.Router();

router.post("/", validateUser, addUser);

export default router;
