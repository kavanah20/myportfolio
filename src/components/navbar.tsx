"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return (
    <nav className="sticky top-0 z-50 shrink-0 border-b border-white/[0.06] bg-[#040404]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-end px-6 sm:px-10 lg:px-16 xl:px-24">
        <ul className="flex items-center gap-8 sm:gap-10 lg:gap-12">
          {navLinks.map(({ href, label, hash }) => {
            const isHome = pathname === "/";
            const isActive =
              isHome && (activeHash === hash || (hash === "#home" && !activeHash));

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-xs font-medium uppercase tracking-[0.2em] transition-colors sm:text-sm ${
                    isActive
                      ? "text-cyan-400"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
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
