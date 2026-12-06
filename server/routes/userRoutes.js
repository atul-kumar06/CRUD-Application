import express from "express";
import {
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

export default router;
