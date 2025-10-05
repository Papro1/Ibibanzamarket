// src/components/Footer.jsx
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
      {/* Top Logo + Description */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Logo & About */}
        <div>
          <img
            src="/logo-icon.png"
            alt="IbiBanzaMarket"
            className="w-20 h-20 mb-4 rounded-lg shadow-lg"
          />
          <p className="text-gray-300">
            <span className="text-xl font-bold tracking-wide">IbiBanza<span className="text-xl font-bold tracking-wide text-[#D4AF37]">Market</span> </span> is your trusted platform for buying and selling plots
            & properties with ease, speed, and transparency.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-4 border-b-2 border-blue-400 inline-block">
            Quick Links
          </h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/" className="hover:text-blue-400 transition">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-400 transition">About Us</a>
            </li>
            <li>
              <a href="/listings" className="hover:text-blue-400 transition">Listings</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-400 transition">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold mb-4 border-b-2 border-blue-400 inline-block">
            Contact
          </h4>
          <ul className="space-y-2 text-gray-300">
            <li>Email: info@ibibanzamarket.com</li>
            <li>Phone: +257 79 000 000</li>
            <li>Address: Bujumbura, Burundi</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-blue-950 py-4 mt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} <span className="text-xl font-bold tracking-wide">IbiBanza<span className="text-xl font-bold tracking-wide text-[#D4AF37]">Market</span> </span>.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-400 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
