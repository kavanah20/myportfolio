"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/#home", label: "Home", hash: "#home" },
  { href: "/#about", label: "About", hash: "#about" },
  { href: "/#projects", label: "Projects", hash: "#projects" },
  { href: "/#contact", label: "Contact", hash: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, activeHash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = (isActive: boolean) =>
    `text-xs font-medium uppercase tracking-[0.2em] transition-colors sm:text-sm ${
      isActive ? "text-cyan-400" : "text-gray-400 hover:text-gray-200"
    }`;

  return (
    <nav className="sticky top-0 z-50 shrink-0 border-b border-white/[0.06] bg-[#040404]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-24">
        <Link
          href="/#home"
          className="text-sm font-semibold tracking-[0.15em] text-cyan-400 md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          KH
        </Link>

        <ul className="hidden items-center gap-8 md:flex sm:gap-10 lg:gap-12">
          {navLinks.map(({ href, label, hash }) => {
            const isHome = pathname === "/";
            const isActive =
              isHome && (activeHash === hash || (hash === "#home" && !activeHash));

            return (
              <li key={href}>
                <Link href={href} className={linkClass(isActive)}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 transition-colors hover:bg-white/5 hover:text-cyan-400 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-white/[0.06] bg-[#040404]/98 backdrop-blur-md transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 sm:px-10">
          {navLinks.map(({ href, label, hash }) => {
            const isHome = pathname === "/";
            const isActive =
              isHome && (activeHash === hash || (hash === "#home" && !activeHash));

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block rounded-md px-3 py-3 ${linkClass(isActive)}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
