"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/prendre-rendez-vous", label: "Prendre rendez-vous" },
  { href: "/avis", label: "Avis" },
  { href: "/asset", label: "Asset" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 w-full py-2">
      <div className="navbar-cloud flex h-14 w-full items-center justify-between rounded-[3rem] px-4 md:rounded-[4rem] md:px-6">
        <div className="container-narrow flex h-full w-full items-center justify-between">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            Conciergerie Pratique
          </Link>
          {/* Desktop : liens visibles */}
          <ul className="hidden items-center gap-6 text-sm font-semibold text-muted md:flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Mobile : bouton menu */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-lg text-foreground transition hover:bg-white/20 md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {/* Mobile : panneau des liens (overlay) */}
      {menuOpen && (
        <div className="container-narrow absolute left-1/2 top-full mt-2 w-[calc(100%-2rem)] max-w-container -translate-x-1/2 rounded-2xl border border-border/50 bg-white/95 px-4 py-4 shadow-lg backdrop-blur md:hidden">
          <ul className="flex flex-col gap-1 text-sm font-semibold text-muted">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition hover:bg-white/80 hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
