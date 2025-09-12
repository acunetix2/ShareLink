// backend/controllers/fileController.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const conn = mongoose.connection;
let gfs;

conn.once("open", () => {
  gfs = new mongoose.mongo.GridFSBucket(conn.db, {
    bucketName: "uploads",
  });
});

// Handle file upload (GridFS already stores the file)
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    res.json({
      message: "✅ File uploaded successfully!",
      file: {
        filename: req.file.filename,
        id: req.file.id,
        mimetype: req.file.mimetype,
      },
      url: `/api/files/${req.file.filename}`, // direct access endpoint
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
};

// List all files
export const listFiles = async (req, res) => {
  try {
    const files = await conn.db.collection("uploads.files").find().toArray();
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch files" });
  }
};

// Get single file (stream)
export const getFile = async (req, res) => {
  try {
    gfs.find({ filename: req.params.filename }).toArray((err, files) => {
      if (!files || files.length === 0) {
        return res.status(404).json({ error: "File not found" });
      }

      gfs.openDownloadStreamByName(req.params.filename).pipe(res);
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch file" });
  }
};
