import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/logo.png"

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Upload", path: "/upload" },
    { name: "Download", path: "/download" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 shadow-lg backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        
        {/* Logo / Brand */}
        <Link
          to="/"
          className="flex items-center text-2xl font-extrabold tracking-wide text-white hover:scale-105 hover:opacity-90 transition-transform"
        >
          <img
            src={Logo}
            alt="Logo"
            className="w-12 h-12 mr-2 rounded-lg border-2 border-white/30 shadow-md"
          />
          <span className="bg-gradient-to-r from-yellow-300 to-orange-400 text-transparent bg-clip-text">
            ShareLink
          </span>
        </Link>

        {/* Links */}
        <div className="hidden sm:flex items-center space-x-2">
          {links.map((link) => (
            <Link key={link.path} to={link.path}>
              <Button
                variant="ghost"
                className={`rounded-2xl px-5 py-2 font-semibold tracking-wide transition-all duration-300 ${
                  location.pathname === link.path
                    ? "bg-white/30 text-white shadow-md scale-105"
                    : "text-white hover:bg-white/20 hover:scale-105"
                }`}
              >
                {link.name}
              </Button>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Placeholder */}
        <div className="sm:hidden">
          <Button
            variant="outline"
            className="border-white/60 text-white bg-white/20 hover:bg-white/30 rounded-xl shadow-sm transition"
          >
            ☰
          </Button>
        </div>
      </div>
    </nav>
  );
}
