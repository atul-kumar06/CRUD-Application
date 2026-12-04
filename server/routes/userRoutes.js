import express from "express";
import { getStatus } from "../controllers/userController.js";
import { searchUsers } from "../controllers/userController.js";

const router = express.Router();

router.get("/status", getStatus);
router.get("/search/:query", searchUsers);

export default router;
