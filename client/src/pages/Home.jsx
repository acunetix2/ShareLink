import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 px-6 py-12">
      <Card className="max-w-4xl w-full bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl border border-gray-300">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-extrabold text-indigo-700">
             Welcome to ShareLink
          </CardTitle>
          <p className="mt-2 text-lg text-gray-600">
            Fast, Secure & Cable-Free File Sharing
          </p>
        </CardHeader>

        <CardContent className="space-y-10">
          {/* Intro */}
          <section className="text-center space-y-4">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              ShareLink makes it <span className="font-semibold text-indigo-600">easy</span> to 
              upload and download <span className="text-pink-600 font-medium">photos</span>, 
              <span className="text-green-600 font-medium"> music</span>, and 
              <span className="text-blue-600 font-medium"> videos</span> across devices —
              without cables, accounts, or complicated setups.  
            </p>
            <p className="text-base text-gray-600">
              Simply <strong>upload your file</strong>, share the unique link, and 
              <strong> download anywhere</strong>. Perfect for students, professionals, 
              and anyone who values speed and simplicity.
            </p>
          </section>

          {/* Features */}
          <section>
            <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-700">
              🌟 Key Features
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-6 bg-pink-100/80 rounded-2xl shadow-md hover:shadow-lg transition">
                <h3 className="font-semibold text-pink-600 mb-2">📸 Photos</h3>
                <p className="text-gray-700 text-sm">
                  Preview and share high-quality images with instant downloads.
                </p>
              </div>
              <div className="p-6 bg-green-100/80 rounded-2xl shadow-md hover:shadow-lg transition">
                <h3 className="font-semibold text-green-600 mb-2">🎵 Music</h3>
                <p className="text-gray-700 text-sm">
                  Upload and listen to your favorite tracks anywhere.
                </p>
              </div>
              <div className="p-6 bg-blue-100/80 rounded-2xl shadow-md hover:shadow-lg transition">
                <h3 className="font-semibold text-blue-600 mb-2">🎬 Videos</h3>
                <p className="text-gray-700 text-sm">
                  Stream or download your clips with seamless playback.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section>
            <h2 className="text-2xl font-semibold text-center mb-6 text-indigo-700">
              💡 Why Choose ShareLink?
            </h2>
            <ul className="space-y-3 text-gray-700 text-sm sm:text-base">
              <li>✅ <span className="font-medium">No Cables Needed</span> – Share wirelessly across devices.</li>
              <li>✅ <span className="font-medium">Cross-Platform</span> – Works on laptops, tablets, and phones.</li>
              <li>✅ <span className="font-medium">Simple Interface</span> – No login, just upload & share.</li>
              <li>✅ <span className="font-medium">Secure Transfers</span> – Ready for encrypted backend APIs.</li>
              <li>✅ <span className="font-medium">Free to Use</span> – Unlimited transfers at no cost.</li>
            </ul>
          </section>

          {/* Call to actions */}
          <section className="text-center space-y-4">
            <p className="text-gray-600">Start sharing your files in seconds</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                asChild
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-2"
              >
                <Link to="/upload">Upload Files</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-indigo-300 text-indigo-700 hover:bg-indigo-50 rounded-xl px-6 py-2"
              >
                <Link to="/download">Download Files</Link>
              </Button>
            </div>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
