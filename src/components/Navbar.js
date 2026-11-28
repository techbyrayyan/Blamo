"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-widest text-[#111111] uppercase">
          Blamo
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={`text-sm font-medium tracking-wider uppercase transition-all duration-300 relative group ${
              pathname === "/"
                ? "text-[#111111]"
                : "text-gray-500 hover:text-[#111111]"
            }`}
          >
            Home
            <span
              className={`absolute -bottom-1 left-0 h-0.5 bg-[#111111] transition-all duration-300 ${
                pathname === "/" ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>

          <Link
            href="/shop"
            className={`text-sm font-medium tracking-wider uppercase transition-all duration-300 relative group ${
              pathname === "/shop"
                ? "text-[#111111]"
                : "text-gray-500 hover:text-[#111111]"
            }`}
          >
            Shop
            <span
              className={`absolute -bottom-1 left-0 h-0.5 bg-[#111111] transition-all duration-300 ${
                pathname === "/shop" ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}
