import express from "express";
import {
  createUsers,
  getAllUsers,
  getStatus,
  getUserById,
  searchUsers,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/status", getStatus);
router.get("/search/:query", searchUsers);
router.get("/:id", getUserById);
router.get("/", getAllUsers);
router.post("/", createUsers);

export default router;
