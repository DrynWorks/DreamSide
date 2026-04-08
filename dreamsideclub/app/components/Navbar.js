"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CHANNEL_URL = "https://www.youtube.com/@Dryn.k";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Media", href: "/media" },
  { label: "Blog", href: "/blog" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      const data = await response.json();
      if (active) setSession(data.session);
    }

    loadSession();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setSession(null);
    router.refresh();
  }

  const isActive = (href) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/6 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-[58px] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="DreamSide Logo"
            width={28}
            height={28}
            className="rounded-full border border-white/10 bg-white/[0.02] object-contain"
            priority
          />
          <span className="text-[11px] uppercase tracking-[0.3em] text-white">DreamSide</span>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={`text-[10px] uppercase tracking-[0.24em] ${
                isActive(href) ? "text-white" : "text-white/45 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white/65 hover:text-white"
          >
            YouTube
          </Link>

          {session ? (
            <>
              <span className="px-2 text-[10px] uppercase tracking-[0.2em] text-white/35">
                {session.name}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-[#8B0000]/40 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-[#ff8f80]"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white/65 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#8B0000] px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white"
              >
                Cadastro
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? "Fechar" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/6 bg-[#090909]/96 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`text-[10px] uppercase tracking-[0.24em] ${
                  isActive(href) ? "text-white" : "text-white/50"
                }`}
              >
                {label}
              </Link>
            ))}

            <Link
              href={CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-full border border-white/10 px-4 py-3 text-center text-[10px] uppercase tracking-[0.24em] text-white/70"
            >
              Abrir canal
            </Link>

            {session ? (
              <button
                onClick={handleLogout}
                className="rounded-full border border-[#8B0000]/40 px-4 py-3 text-[10px] uppercase tracking-[0.24em] text-[#ff8f80]"
              >
                Sair da conta
              </button>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link
                  href="/login"
                  className="flex-1 rounded-full border border-white/10 px-4 py-3 text-center text-[10px] uppercase tracking-[0.24em] text-white/70"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="flex-1 rounded-full bg-[#8B0000] px-4 py-3 text-center text-[10px] uppercase tracking-[0.24em] text-white"
                >
                  Cadastro
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
