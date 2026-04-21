"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/pisos", label: "Pisos" },
  { href: "/escaleras", label: "Escaleras" },
  { href: "/deck", label: "Deck" },
  { href: "/cubiertas", label: "Cubiertas" },
  { href: "/guardaescobas", label: "Guardaescobas" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#2C1A0E] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/images/logo-pisos-atm.webp"
              alt="Pisos ATM"
              width={120}
              height={48}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                  pathname === link.href
                    ? "text-[#B5651D] border-b-2 border-[#B5651D]"
                    : "text-[#F5EDE0] hover:text-[#B5651D]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Phone CTA */}
          <a
            href="https://wa.me/573103410331"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#B5651D] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#9A5418] transition-colors"
            aria-label="Llamar a Pisos ATM"
          >
            <Phone size={15} />
            <span>+57 310 341 0331</span>
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#F5EDE0] p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1C1209] border-t border-[#3D2B1F]">
          <nav className="px-4 pt-2 pb-4 space-y-1" aria-label="Menú móvil">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 text-base rounded transition-colors ${
                  pathname === link.href
                    ? "text-[#B5651D] bg-[#2C1A0E]"
                    : "text-[#F5EDE0] hover:bg-[#2C1A0E]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/573103410331"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#B5651D] text-white px-4 py-3 rounded mt-2 font-medium"
            >
              <Phone size={16} />
              +57 310 341 0331
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
