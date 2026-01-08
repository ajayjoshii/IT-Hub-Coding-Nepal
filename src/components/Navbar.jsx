import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import SearchBar from "../pages/SearchBar";

export default function Navbar() {
  const [showLogin, setShowLogin] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-700 text-white px-3 py-0.5 sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/Image.png"
            alt="Nepal IT Hub Logo"
            className="w-17 h-10 rounded-md shadow-md"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <NavLinks />
          <SearchBar />
          <AuthButton showLogin={showLogin} />
        </div>

        {/* Mobile Menu Hamburger + SearchBar */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Search Bar */}
          <div className="w-full">
            <SearchBar />
          </div>

          {/* Hamburger Button */}
          <button
            className="text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>









      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-blue-600 rounded-xl p-5 space-y-4 animate-slideDown">
          <NavLinks mobile closeMenu={() => setMenuOpen(false)} />
          <AuthButton showLogin={showLogin} full closeMenu={() => setMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
}

/* ---------- Reusable Components ---------- */

function NavLinks({ mobile = false, closeMenu }) {
  const baseClass =
    "font-bold text-lg hover:text-yellow-300 transition duration-300";

  const mobileClass =
    "block py-2 border-b border-blue-500 last:border-none";

  return (
    <>
      <Link to="/" onClick={closeMenu} className={`${baseClass} ${mobile && mobileClass}`}>
        Home
      </Link>
      <Link to="/about" onClick={closeMenu} className={`${baseClass} ${mobile && mobileClass}`}>
        About
      </Link>
      <Link to="/courses" onClick={closeMenu} className={`${baseClass} ${mobile && mobileClass}`}>
        Courses
      </Link>
      <Link to="/contact" onClick={closeMenu} className={`${baseClass} ${mobile && mobileClass}`}>
        Contact
      </Link>
    </>
  );
}

function AuthButton({ showLogin, full = false, closeMenu }) {
  return showLogin ? (
    <Link
      to="/login"
      onClick={closeMenu}
      className={`bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-500 hover:text-white transition duration-500 ${full && "w-full text-center block"
        }`}
    >
      Login
    </Link>
  ) : (
    <Link
      to="/signup"
      onClick={closeMenu}
      className={`bg-white text-blue-700 px-4 py-2 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-500 hover:text-white transition duration-500 ${full && "w-full text-center block"
        }`}
    >
      Signup
    </Link>
  );
}
