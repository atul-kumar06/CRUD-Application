import express from "express";
import {
  createUsers,
  deleteUser,
  getAllUsers,
  getStatus,
  getUserById,
  searchUsers,
  updateUser,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/status", getStatus);
router.get("/search/:query", searchUsers);
router.get("/:id", getUserById);
router.get("/", getAllUsers);
router.post("/", createUsers);
router.put("/:id", updateUser);
router.delete("./:id", deleteUser);
export default router;
