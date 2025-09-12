import { useState, useEffect } from "react";
import axios from "axios";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function Download() {
  const [files, setFiles] = useState({
    photos: [],
    music: [],
    videos: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await axios.get(
          "https://sharelink-iao6.onrender.com/api/files"
        );
        const categorized = { photos: [], music: [], videos: [] };

        res.data.forEach((file) => {
          if (file.type === "image") categorized.photos.push(file);
          else if (file.type === "audio") categorized.music.push(file);
          else if (file.type === "video") categorized.videos.push(file);
        });

        setFiles(categorized);
      } catch (err) {
        console.error("Error fetching files:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, []);

  // ✅ Generate GridFS file URL
  const getFileUrl = (id) =>
    `https://sharelink-iao6.onrender.com/api/file/${id}`;

  const renderPreview = (file) => {
    switch (file.type) {
      case "image":
        return (
          <img
            src={getFileUrl(file._id)}
            alt={file.name}
            className="w-full h-40 object-cover rounded-lg"
          />
        );
      case "audio":
        return (
          <audio
            controls
            src={getFileUrl(file._id)}
            className="w-full mt-2"
          />
        );
      case "video":
        return (
          <video
            controls
            src={getFileUrl(file._id)}
            className="w-full h-40 rounded-lg"
          />
        );
      default:
        return <p className="text-sm text-gray-500">No preview available</p>;
    }
  };

  const renderFiles = (category) => {
    if (files[category].length === 0) {
      return (
        <p className="text-center text-gray-600 mt-6">
          No {category} uploaded yet.
        </p>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {files[category].map((file) => (
          <Card
            key={file._id}
            className="p-4 shadow-lg hover:shadow-xl bg-white/70 backdrop-blur-md border border-gray-200 transition-all duration-300 rounded-2xl"
          >
            <CardContent className="flex flex-col items-center text-center space-y-3">
              <h3 className="font-semibold text-gray-800 truncate w-full">
                {file.name}
              </h3>

              {renderPreview(file)}

              <div className="text-sm text-gray-600 mt-2 space-y-1">
                <p>
                  Name:{" "}
                  <span className="font-medium capitalize">{file.name}</span>
                </p>
                <p>
                  Date:{" "}
                  {file.createdAt
                    ? new Date(file.createdAt).toLocaleString()
                    : "N/A"}
                </p>
              </div>

              {/* ✅ Download from MongoDB */}
              <Button
                asChild
                className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
              >
                <a href={getFileUrl(file._id)} download>
                  Download
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-10">
      <div className="max-w-5xl mx-auto p-6 bg-white/50 backdrop-blur-md rounded-3xl shadow-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-indigo-700">
          📂 Download Your Files
        </h1>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin w-8 h-8 text-indigo-600" />
            <span className="ml-3 text-gray-700">Loading files...</span>
          </div>
        ) : (
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid grid-cols-3 gap-2 bg-gray-200 p-2 rounded-xl">
              <TabsTrigger
                value="photos"
                className="data-[state=active]:bg-pink-500 data-[state=active]:text-white rounded-lg"
              >
                Photos
              </TabsTrigger>
              <TabsTrigger
                value="music"
                className="data-[state=active]:bg-green-500 data-[state=active]:text-white rounded-lg"
              >
                Music
              </TabsTrigger>
              <TabsTrigger
                value="videos"
                className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-lg"
              >
                Videos
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos">{renderFiles("photos")}</TabsContent>
            <TabsContent value="music">{renderFiles("music")}</TabsContent>
            <TabsContent value="videos">{renderFiles("videos")}</TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
