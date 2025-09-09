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
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo / Brand */}
        <Link
          to="/"
          className="flex items-center text-2xl font-extrabold tracking-tight text-white hover:opacity-90 transition"
        >
          <img
            src={Logo}
            alt="Logo"
            className="w-14 h-14 mr-2 rounded"
          />
          ShareLink
        </Link>

        {/* Links */}
        <div className="hidden sm:flex items-center space-x-2">
          {links.map((link) => (
            <Link key={link.path} to={link.path}>
              <Button
                variant="ghost"
                className={`rounded-xl px-4 py-2 font-medium transition-all ${
                  location.pathname === link.path
                    ? "bg-white/20 text-white shadow-sm"
                    : "text-white hover:bg-white/10"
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
            className="border-white text-white bg-white/20 hover:bg-white/30 rounded-xl"
          >
            Menu
          </Button>
        </div>
      </div>
    </nav>
  );
}
