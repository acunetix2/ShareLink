// backend/routes/fileRoutes.js
import express from "express";
import upload from "../middleware/upload.js";
import { uploadFile, listFiles } from "../controllers/fileController.js";

const router = express.Router();

// Upload file
router.post("/upload", upload.single("file"), uploadFile);

// List all files
router.get("/files", listFiles);

export default router;
