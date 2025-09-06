// src/layouts/MainLayout.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logoshort.png";

// Icons
import { FaTwitter, FaLinkedin, FaFacebook, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const MainLayout = ({ children }) => {
  return (
    <div className="bg-black/93 min-h-screen w-full text-white font-sans">
      {/* === HEADER === */}
      <header className="p-3 px-6 text-[#D4AF37] flex justify-between items-center bg-black/96 shadow-md text-sm sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <img src={logo} alt="Logo" width="60" />
          <div className="hidden md:flex flex-col text-white">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#D4AF37]" />
              <span>+91 96250 60017</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-[#D4AF37]" />
              <span>aspiresetgo@gmail.com</span>
            </div>
          </div>
        </div>
        {/* We link to the /login page now */}
        <Link to="/login" className="bg-[#D4AF37] text-black font-bold py-2 px-5 rounded-lg transition-transform duration-300 hover:scale-105 text-center">
          Login / Sign Up
        </Link>
      </header>

      {/* This is where the page-specific content will go */}
      <main>
        {children}
      </main>

      {/* === FOOTER === */}
      <footer className="bg-black text-gray-400 py-10 px-4 text-center">
        <img src={logo} alt="Logo" width="70" className="mx-auto mb-4" />
        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="text-2xl hover:text-[#D4AF37] transition-colors"><FaTwitter /></a>
          <a href="#" className="text-2xl hover:text-[#D4AF37] transition-colors"><FaLinkedin /></a>
          <a href="#" className="text-2xl hover:text-[#D4AF37] transition-colors"><FaFacebook /></a>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-6">
          <p>Helpline: <a href="tel:+919625060017" className="text-white hover:underline">+91 96250 60017</a></p>
          <p>Contact us: <a href="mailto:aspiresetgo@gmail.com" className="text-white hover:underline">aspiresetgo@gmail.com</a></p>
        </div>
        <p className="mt-6">&copy; {new Date().getFullYear()} AspireSetGO. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default MainLayout;