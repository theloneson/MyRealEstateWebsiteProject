import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-3">Estate</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted partner in finding and managing premium real estate properties.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white transition">Home</li>
            <li className="hover:text-white transition">Projects</li>
            <li className="hover:text-white transition">About</li>
            <li className="hover:text-white transition">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Connect with Us</h3>
          <div className="flex gap-4">
            <FaFacebook className="text-xl hover:text-primary transition cursor-pointer" />
            <FaInstagram className="text-xl hover:text-primary transition cursor-pointer" />
            <FaLinkedin className="text-xl hover:text-primary transition cursor-pointer" />
            <FaTwitter className="text-xl hover:text-primary transition cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-5">
        © {new Date().getFullYear()} BlueHaven Real Estate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
