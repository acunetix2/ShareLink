export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-xl font-bold">ShareLink</h2>
          <p className="text-sm text-white/80 mt-2">
            Share photos, music, and videos between devices securely and without cables. 
            Simple, fast, and reliable.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="/" className="hover:underline hover:text-white/90">Home</a>
            </li>
            <li>
              <a href="/upload" className="hover:underline hover:text-white/90">Upload</a>
            </li>
            <li>
              <a href="/download" className="hover:underline hover:text-white/90">Download</a>
            </li>
          </ul>
        </div>

        {/* Contact / Credits */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Contact</h3>
          <p className="text-sm text-white/80">support@mediashare.com</p>
          <p className="text-sm text-white/80">&copy; {new Date().getFullYear()} ShareLink</p>
          <p className="text-xs text-white/70 mt-2">Built ShareLink Devs</p>
        </div>
      </div>
    </footer>
  );
}
