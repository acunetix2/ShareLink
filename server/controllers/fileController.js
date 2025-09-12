// backend/controllers/fileController.js
import File from "../models/File.js";

// Handle file upload
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const fileType = req.file.mimetype.startsWith("image")
      ? "image"
      : req.file.mimetype.startsWith("audio")
      ? "audio"
      : req.file.mimetype.startsWith("video")
      ? "video"
      : "other";

    const file = new File({
      name: req.file.originalname,
      url: `/uploads/${req.file.filename}`,
      type: fileType,
    });

    await file.save();
    res.json({ message: "✅ File uploaded successfully!", file });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
};

// List all files
export const listFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch files" });
  }
};
