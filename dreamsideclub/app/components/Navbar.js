"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Media", href: "/media" },
  { label: "Blog", href: "/blog" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => pathname === href;

  return (
    <nav className="bg-black border-b border-[#1a1a1a] sticky top-0 z-50 backdrop-blur-sm bg-black/90">
      <div className="flex items-center justify-between px-6 h-[60px]">
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <Image
            src="/logo.png"
            alt="DreamSide Logo"
            width={60}
            height={60}
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-5">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`relative text-[10px] tracking-[3px] uppercase transition-colors ${
                  isActive(href) ? "text-white" : "text-[#aaa] hover:text-white"
                }`}
              >
                {label}
                {isActive(href) && (
                  <span className="absolute -bottom-[22px] left-0 right-0 h-[2px] bg-[#8B0000]"></span>
                )}
              </Link>
            ))}
          </div>
          <div className="w-px h-4 bg-[#222]"></div>
          <div className="flex items-center gap-3">
            {["IG", "TT", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] tracking-[1px] text-[#666] hover:text-white transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-[#1a1a1a] px-6 py-4 flex flex-col gap-4">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`text-[11px] tracking-[3px] uppercase ${
                isActive(href) ? "text-white border-l-2 border-[#8B0000] pl-3" : "text-[#aaa] hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="flex gap-4 pt-2 border-t border-[#1a1a1a]">
            {["IG", "TT", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] tracking-[1px] text-[#666] hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
