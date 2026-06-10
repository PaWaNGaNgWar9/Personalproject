import { Link } from "react-router-dom";
import { useState } from "react";

import { AiFillHome } from "react-icons/ai";
import { MdDesignServices, MdEmail } from "react-icons/md";
import { FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { IoInformationCircle } from "react-icons/io5";
import { FiPhone, FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass =
    "flex items-center gap-2 relative text-white hover:text-cyan-300 transition duration-300 " +
    "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] " +
    "after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full " +
    "hover:-translate-y-0.5";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#08121F]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-sm shadow-cyan-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src="/icon.png" alt="NexoraData" className="h-12 object-contain" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">

          <Link to="/" className={linkClass}>
            <AiFillHome />
            Home
          </Link>

          <Link to="/services" className={linkClass}>
            <MdDesignServices />
            Services
          </Link>

          <Link to="/Events" className={linkClass}>
            <FaCalendarAlt />
            Events
          </Link>

          <Link to="/mailinglist" className={linkClass}>
            <MdEmail />
            Mailing List
          </Link>

          <Link to="/about" className={linkClass}>
            <IoInformationCircle />
            About
          </Link>

          <Link to="/contact" className={linkClass}>
            <FiPhone />
            Contact
          </Link>

          <Link to="/account">
            <button className="flex items-center gap-2 rounded-lg px-4 py-2 
              bg-gradient-to-r from-cyan-400 to-green-400 text-black font-semibold 
              transition duration-300 hover:scale-110 hover:shadow-[0_0_20px_#22d3ee] active:scale-95">
              <FaUserCircle />
              Account
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#08121F] border-t border-cyan-500/20">
          <div className="flex flex-col px-6 py-5 gap-5 text-white">

            <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <AiFillHome />
              Home
            </Link>

            <Link to="/services" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <MdDesignServices />
              Services
            </Link>

            <Link to="/Events" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <FaCalendarAlt />
              Events
            </Link>

            <Link to="/mailinglist" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <MdEmail />
              Mailing List
            </Link>

            <Link to="/about" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <IoInformationCircle />
              About
            </Link>

            <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-cyan-300 transition">
              <FiPhone />
              Contact
            </Link>

            <Link to="/account" onClick={() => setMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2 
                bg-gradient-to-r from-cyan-400 to-green-400 text-black font-semibold">
                <FaUserCircle />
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