"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContactScroll = () => {
    setMenuOpen(false);
    if (pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contact";
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/5">
      <div className="px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <Image
            src="/logo.png"
            alt="Pengbo Intelligence Lab"
            width={150}
            height={150}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-gray-300">
          <Link href="/solutions" className="hover:text-white transition" style={{ textDecoration: "none" }}>
            Solutions
          </Link>
          <Link href="/about" className="hover:text-white transition" style={{ textDecoration: "none" }}>
            About
          </Link>
          <button
            onClick={handleContactScroll}
            className="px-5 py-2 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition"
          >
            Contact
          </button>
        </div>

        {/* Hamburger Button (mobile only) */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6 pt-2 text-gray-300 border-t border-white/10">
          <Link
            href="/solutions"
            className="hover:text-white transition text-base"
            style={{ textDecoration: "none" }}
            onClick={() => setMenuOpen(false)}
          >
            Solutions
          </Link>
          <Link
            href="/about"
            className="hover:text-white transition text-base"
            style={{ textDecoration: "none" }}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <button
            onClick={handleContactScroll}
            className="w-full px-5 py-2.5 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition text-base font-medium"
          >
            Contact
          </button>
        </div>
      )}
    </div>
  );
}