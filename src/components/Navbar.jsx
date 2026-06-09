import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#08121F]/95 backdrop-blur-md border-b border-cyan-500/20 shadow shadow-amber-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/">
          <img
            src="/icon.png"
            alt="NexoraData"
            className="h-12 object-contain"
          />
        </Link>

        {/*------------ Desktop Menu--------------- */}
        <div className="hidden md:flex items-center gap-10 text-white">
          <Link to="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link to="/services" className="hover:text-cyan-400 transition">
            Services
          </Link>

          <Link to="/about" className="hover:text-cyan-400 transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>

          <Link to="/account">
            <button className="rounded-lg px-4 py-2 bg-gradient-to-r from-cyan-400 to-green-400 text-black font-semibold hover:scale-105 transition">
              Account
            </button>
          </Link>
        </div>

        {/* -----------Mobile Menu Button --------*/}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ----------Mobile Menu ---------*/}
      {menuOpen && (
        <div className="md:hidden bg-[#08121F] border-t border-cyan-500/20">
          <div className="flex flex-col px-6 py-5 gap-5 text-white">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-400"
            >
              Home
            </Link>

            <Link
              to="/services"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-400"
            >
              Services
            </Link>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-400"
            >
              About
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-400"
            >
              Contact
            </Link>

            <Link to="/account" onClick={() => setMenuOpen(false)}>
              <button className="w-full rounded-lg px-4 py-2 bg-gradient-to-r from-cyan-400 to-green-400 text-black font-semibold">
                Account
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;