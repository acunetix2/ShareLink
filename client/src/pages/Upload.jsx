import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import axios from "axios";

function AlertCard({ type, title, message, onClose, shareLink }) {
  const isSuccess = type === "success";

  return (
    <div className="fixed top-5 right-5 z-50 animate-fade-in">
      <Card className="w-[320px] shadow-lg border rounded-2xl">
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

          {isSuccess && shareLink && (
            <div className="space-y-2">
              <a
                href={shareLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-100 rounded-lg p-2 break-all text-xs text-blue-600 hover:underline"
              >
                {shareLink}
              </a>
              <Button
                className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
                onClick={() => navigator.clipboard.writeText(shareLink)}
              >
                Copy Link
              </Button>
            </div>
          )}

          <Button
            className={`w-full rounded-xl ${
              isSuccess
                ? "bg-green-500 hover:bg-green-600"
                : "bg-red-500 hover:bg-red-600"
            } text-white`}
            onClick={onClose}
          >
            {isSuccess ? "Done" : "Close"}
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
  const [alert, setAlert] = useState(null);
  const [shareLink, setShareLink] = useState("");

  // Auto-dismiss alert after 5s
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const handleFile = (f) => {
    if (f && f[0]) setFile(f[0]);
  };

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

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // ✅ Upload to backend
      const res = await axios.post(
        "https://sharelink-iao6.onrender.com/api/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (event) => {
            const percent = Math.round((event.loaded * 100) / event.total);
            setProgress(percent);
          },
        }
      );

      // ✅ Use backend’s returned fileId for MongoDB GridFS link
      const link = `https://sharelink-iao6.onrender.com/api/file/${res.data.fileId}`;

      setUploading(false);
      setShareLink(link);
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
        title: "Upload Failed",
        message: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-10">
      {alert && (
        <AlertCard
          type={alert.type}
          title={alert.title}
          message={alert.message}
          onClose={() => setAlert(null)}
          shareLink={shareLink}
        />
      )}

      <Card className="w-[450px] bg-white/60 backdrop-blur-lg shadow-xl rounded-3xl border border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-center text-indigo-700">
            📤 Upload a File
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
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

          <Button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>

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
