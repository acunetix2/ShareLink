// backend/models/File.js
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    name: String,
    url: String, // path to the file
    type: String, // image | audio | video | other
  },
  { timestamps: true }
);

export default mongoose.model("File", fileSchema);
