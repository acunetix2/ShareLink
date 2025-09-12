// backend/middleware/upload.js
import multer from "multer";
import { GridFsStorage } from "multer-gridfs-storage";
import dotenv from "dotenv";

dotenv.config();

const storage = new GridFsStorage({
  url: process.env.MONGO_URI, // ✅ your MongoDB Atlas connection string
  options: { useNewUrlParser: true, useUnifiedTopology: true },
  file: (req, file) => {
    return {
      bucketName: "uploads", // GridFS collection name => uploads.files & uploads.chunks
      filename: Date.now() + "-" + file.originalname,
    };
  },
});

const upload = multer({ storage });
export default upload;
