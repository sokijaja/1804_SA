"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const links = [
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/60 backdrop-blur-md border-b border-[#C9A84C]/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">

        {/* Logo */}
        <a href="#" aria-label="1804 Suites & Apartments — Home" className="flex items-center opacity-90 hover:opacity-100 transition-opacity duration-200">
          <Image
            src="/1804_sa_logo.svg"
            alt="1804 Suites & Apartments"
            width={120}
            height={66}
            priority
            className="h-10 w-auto"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-white/70 hover:text-[#C9A84C] text-xs tracking-[0.3em] uppercase transition-colors duration-200 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#C9A84C] after:transition-all after:duration-300 hover:after:w-full"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {l.label}
            </a>
          ))}

          {/* Divider */}
          <div className="w-px h-4 bg-[#C9A84C]/30" />

          <a
            href="#contact"
            className="text-xs tracking-[0.3em] uppercase px-6 py-3 bg-[#C9A84C] text-[#1A1A1A] font-semibold hover:bg-[#E2C97E] transition-colors duration-200"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Book Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[1.5px] bg-[#C9A84C] transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-[#C9A84C] transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-[#C9A84C] transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="bg-black/70 backdrop-blur-md border-t border-[#C9A84C]/20 px-6 pb-6 pt-4 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/70 hover:text-[#C9A84C] text-xs tracking-[0.3em] uppercase transition-colors duration-200"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-xs tracking-[0.3em] uppercase px-6 py-3 bg-[#C9A84C] text-[#1A1A1A] font-semibold text-center hover:bg-[#E2C97E] transition-colors duration-200 mt-1"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}
