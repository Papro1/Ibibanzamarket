// src/components/Header.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/logo.png"
              alt="IbiBanzaMarket Logo"
              className="h-10 w-10 rounded-full"
            />
            <span className="text-xl font-bold text-[#0B2545]">
              IbiBanza
              <span className="text-[#D4AF37]">Market</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#D4AF37] font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#D4AF37] font-medium">
              About
            </Link>
            <Link to="/how" className="text-gray-700 hover:text-[#D4AF37] font-medium">
              How It Works
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#D4AF37] font-medium">
              Contact
            </Link>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex">
            <a
              href="#"
              className="bg-[#D4AF37] text-[#0B2545] px-4 py-2 rounded-lg hover:opacity-90 transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 hover:text-[#0B2545] focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    menuOpen
                      ? "M6 18L18 6M6 6l12 12" // Close icon
                      : "M4 6h16M4 12h16M4 18h16" // Hamburger
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col space-y-4 p-4">
              <Link to="/" className="text-gray-700 hover:text-[#D4AF37] font-medium" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-[#D4AF37] font-medium" onClick={() => setMenuOpen(false)}>
                About
              </Link>
              <Link to="/how" className="text-gray-700 hover:text-[#D4AF37] font-medium" onClick={() => setMenuOpen(false)}>
                How It Works
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#D4AF37] font-medium" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
              <a
                href="#"
                className="bg-[#D4AF37] text-[#0B2545] px-4 py-2 rounded-lg hover:opacity-90 transition text-center"
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

