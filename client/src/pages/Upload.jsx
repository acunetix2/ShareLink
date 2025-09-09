import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import axios from "axios";

// ✅ Reusable AlertCard Component
function AlertCard({ type, title, message, onClose }) {
  const isSuccess = type === "success";

  return (
    <div className="fixed top-5 right-5 z-50">
      <Card className="w-[300px] shadow-lg border rounded-2xl">
        <CardHeader className="flex flex-col items-center space-y-2">
          <div
            className={`w-12 h-12 flex items-center justify-center rounded-full ${
              isSuccess ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <span
              className={`text-2xl ${
                isSuccess ? "text-green-600" : "text-red-600"
              }`}
            >
              {isSuccess ? "✔️" : "❗"}
            </span>
          </div>
          <CardTitle
            className={`text-lg font-bold ${
              isSuccess ? "text-green-700" : "text-red-700"
            }`}
          >
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center text-sm text-gray-600 space-y-4">
          <p>{message}</p>
          <Button
            className={`w-full rounded-xl ${
              isSuccess
                ? "bg-green-500 hover:bg-green-600"
                : "bg-red-500 hover:bg-red-600"
            } text-white`}
            onClick={onClose}
          >
            {isSuccess ? "Done" : "Take Action"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Upload() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [alert, setAlert] = useState(null); // {type, title, message}

  // Handle file select
  const handleFile = (f) => {
    if (f && f[0]) setFile(f[0]);
  };

  // Drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files);
  };

  // Upload to backend
  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);

      await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          setProgress(percent);
        },
      });

      setUploading(false);
      setAlert({
        type: "success",
        title: "Success",
        message: "Your file was uploaded successfully!",
      });
      setFile(null);
    } catch (err) {
      console.error(err);
      setUploading(false);
      setAlert({
        type: "error",
        title: "Warning!!",
        message: "Upload failed. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-10">
      {/* Alert Card */}
      {alert && (
        <AlertCard
          type={alert.type}
          title={alert.title}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <Card className="w-[450px] bg-white/60 backdrop-blur-lg shadow-xl rounded-3xl border border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-center text-indigo-700">
            📤 Upload a File
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Drag & Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition duration-300 ${
              dragActive
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-300 bg-white/30"
            }`}
          >
            {file ? (
              <p className="text-sm font-medium text-gray-800">{file.name}</p>
            ) : (
              <p className="text-sm text-gray-600">
                Drag & drop a file here, or click below to select
              </p>
            )}
          </div>

          {/* File input */}
          <input
            type="file"
            id="fileInput"
            className="hidden"
            onChange={(e) => handleFile(e.target.files)}
          />
          <Button
            variant="outline"
            className="w-full rounded-xl border-indigo-300 text-indigo-700 hover:bg-indigo-50"
            onClick={() => document.getElementById("fileInput").click()}
          >
            Choose File
          </Button>

          {/* Upload button */}
          <Button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>

          {/* Progress bar */}
          {uploading && (
            <div className="mt-2">
              <Progress
                value={progress}
                className="w-full h-2 bg-gray-200 rounded-full"
              />
              <p className="text-xs text-gray-600 mt-1 text-center">
                {progress}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
