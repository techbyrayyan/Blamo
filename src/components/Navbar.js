"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] grid grid-cols-3 items-center">
        {/* Left spacer to keep logo centered */}
        <div aria-hidden="true" />

        {/* Centered Logo */}
        <Link href="/" className="justify-self-center flex items-center">
          <Image
            src="/logo.png"
            alt="Blamo"
            width={260}
            height={90}
            priority
            className="h-11 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Nav Links */}
        <div className="justify-self-end flex items-center gap-4 sm:gap-8">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm font-semibold tracking-wider uppercase transition-all duration-300 relative group ${
                  isActive
                    ? "text-[#781e2d]"
                    : "text-[#781e2d]/70 hover:text-[#781e2d]"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#781e2d] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
