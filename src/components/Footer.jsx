import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* LOGO + DESCRIPTION */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-3">Your Company</h2>
          <p className="text-sm">
            We provide high-quality web solutions to help businesses grow online.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to={'/'}>Home</Link></li>
            <li><Link to={'/about'}>About</Link></li>
            <li><Link to={'/services'}>Service</Link></li>
            <li><Link to={'/contact'}>Contact</Link></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Web Development</a></li>
            <li><a href="#" className="hover:text-white">UI/UX Design</a></li>
            <li><a href="#" className="hover:text-white">Digital Marketing</a></li>
            <li><a href="#" className="hover:text-white">Brand Identity</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 Kerala, India</li>
            <li>📞 +91 98765 43210</li>
            <li>📧 info@yourcompany.com</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM LINE */}
      <div className="text-center text-sm text-gray-400 mt-10">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
