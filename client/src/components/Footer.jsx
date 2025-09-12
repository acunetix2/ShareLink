export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-700 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            ShareLink
          </h2>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">
            Share photos, music, and videos between devices securely and without cables. 
            Simple, fast, and reliable.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-indigo-400 transition">Home</a>
            </li>
            <li>
              <a href="/upload" className="hover:text-purple-400 transition text-green-700">Upload</a>
            </li>
            <li>
              <a href="/download" className="hover:text-pink-400 transition">Download</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg text-white mb-3">Contact</h3>
          <p className="text-sm text-gray-400">support@mediashare.com</p>
          <p className="text-sm text-gray-400 mt-1">
            &copy; {new Date().getFullYear()} ShareLink Team
          </p>
        </div>
      </div>
    </footer>
  );
}
