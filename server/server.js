import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import fileRoutes from "./routes/fileRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import connectDB from "./config/db.js";  // ✅ Import function

dotenv.config();
const app = express();

// __dirname setup (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

app.use(cors({
  origin: "https://share-link-rho.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// ✅ Connect to MongoDB
connectDB();

// Routes
app.use("/api", fileRoutes);

// Static files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
