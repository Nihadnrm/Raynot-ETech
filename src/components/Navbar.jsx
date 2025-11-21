import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Shadow on scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full">

      {/* TOP OFFER BAR */}
      <div className="text-center font-medium py-2 bg-black text-white text-xs tracking-wide">
        ⚡ Exclusive Deal: Up to 35% OFF on Smart Gadgets — Limited Time Only!
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between 
        px-6 md:px-16 lg:px-24 xl:px-32 h-[72px] bg-white text-black 
        transition-all duration-300 border-b
        ${isScrolled ? "shadow-lg backdrop-blur-md" : "shadow-none"}`}
      >

        {/* LOGO */}
        <Link to="/" className="flex items-center select-none">
          <span className="text-2xl font-extrabold tracking-wide">
            RAYNOTT<span className="text-gray-600"> E-TECH</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center space-x-12 font-medium text-sm">
          <li><Link to="/" className="hover:text-gray-600">Home</Link></li>
          <li><Link to="/about" className="hover:text-gray-600">About</Link></li>
          <li><Link to="/services" className="hover:text-gray-600">Services</Link></li>
          <li><Link to="/projects" className="hover:text-gray-600">Projects</Link></li>
          <li><Link to="/careers" className="hover:text-gray-600">Career</Link></li>
          <li><Link to="/admin" className="hover:text-gray-600">Admin</Link></li>
        </ul>

        {/* DESKTOP CTA */}
        <Link
          to="/contact"
          className="hidden md:inline-block bg-black text-white text-sm px-6 py-2 rounded-full 
          hover:opacity-90 active:scale-95 transition"
        >
          Contact Us
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden active:scale-95 transition"
          aria-label="menu"
        >
          <svg width="30" height="30" viewBox="0 0 30 30">
            <path d="M3 7h24M3 15h24M3 23h24" stroke="black" strokeWidth="2" />
          </svg>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-[72px] left-0 w-full bg-white shadow-lg border-b 
        p-6 md:hidden z-40 transition-all duration-300 
        transform ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}`}
      >
        <ul className="flex flex-col space-y-5 text-lg font-medium">
          <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link to="/services" onClick={() => setOpen(false)}>Services</Link></li>
          <li><Link to="/projects" onClick={() => setOpen(false)}>Projects</Link></li>
          <li><Link to="/careers" onClick={() => setOpen(false)}>Career</Link></li>
          <li><Link to="/admin" onClick={() => setOpen(false)}>Admin</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>

        {/* MOBILE CTA BUTTON */}
        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className="bg-black text-white text-sm mt-6 hover:opacity-90 active:scale-95 
          transition w-full h-11 rounded-full flex items-center justify-center"
        >
          Contact Us
        </Link>
      </div>

      {/* Space below navbar */}
      <div className="h-[72px]"></div>
    </div>
  );
};

export default Navbar;
