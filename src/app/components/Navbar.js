"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const handleContactScroll = () => {
    if (pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contact";
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between bg-black/30 backdrop-blur-md border-b border-white/5">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
        <Image
          src="/logo.png"
          alt="Pengbo Intelligence Lab"
          width={180}
          height={180}
          priority
        />
      </Link>

      {/* Nav Links + CTA */}
      <div className="flex items-center gap-8 text-gray-300">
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
    </div>
  );
}