import express from "express";
import cors from "cors";
export const app = express();
import router from "./routes/userRoutes.js";

// middleware;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/users", router);
