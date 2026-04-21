import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const categories = [
  { href: "/pisos", label: "Pisos" },
  { href: "/escaleras", label: "Escaleras" },
  { href: "/deck", label: "Deck" },
  { href: "/cubiertas", label: "Cubiertas" },
  { href: "/guardaescobas", label: "Guardaescobas" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

const social = [
  {
    href: "https://www.instagram.com/pisos_atm/",
    label: "Instagram",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8c1.99 0 3.6-1.61 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3z",
  },
  {
    href: "https://www.facebook.com/pisos.atm.5",
    label: "Facebook",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    href: "https://www.linkedin.com/in/pisos-atm-84927a18b/",
    label: "LinkedIn",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zm2-7a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2z",
  },
  {
    href: "https://x.com/PISOSATM",
    label: "X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1209] text-[#D4B896]">
      {/* Top bar */}
      <div className="border-b border-[#3D2B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#A08060]">
            <span className="text-[#D4943A] font-semibold">Arte y tecnología en madera</span>
            {" "}— Instalación y restauración en toda Colombia.
          </p>
          <a
            href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B5651D] text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-[#9A5418] transition-colors flex-shrink-0"
          >
            <Phone size={14} />
            Cotización gratis
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo-pisos-atm.webp"
              alt="Pisos ATM"
              width={130}
              height={52}
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="text-sm leading-relaxed text-[#8A6840] mb-6 max-w-xs">
              Más de 15 años transformando espacios con arte y tecnología en madera.
              Instalación, restauración y mantenimiento de pisos, escaleras, deck y más.
            </p>
            <div className="flex gap-3">
              {social.map(({ href, path, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded border border-[#3D2B1F] text-[#8A6840] hover:text-[#D4943A] hover:border-[#D4943A] transition-colors"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[#F5EDE0] font-semibold mb-5 text-xs uppercase tracking-[0.15em]">
              Servicios
            </h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="text-sm text-[#8A6840] hover:text-[#D4943A] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#3D2B1F] group-hover:bg-[#D4943A] transition-colors" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#F5EDE0] font-semibold mb-5 text-xs uppercase tracking-[0.15em]">
              Contáctanos
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="https://wa.me/573103410331"
                  className="flex items-start gap-3 text-[#8A6840] hover:text-[#D4943A] transition-colors"
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0" />
                  <span>+57 310 341 0331</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:servicioalcliente@pisosatm.com"
                  className="flex items-start gap-3 text-[#8A6840] hover:text-[#D4943A] transition-colors"
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0" />
                  <span>servicioalcliente@pisosatm.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[#8A6840]">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" />
                <span>Colombia — cobertura nacional</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3D2B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#5C3D20]">
            © {new Date().getFullYear()} Pisos ATM. Todos los derechos reservados.
          </p>
          <p className="text-xs text-[#5C3D20]">
            Hecho por{" "}
            <a
              href="https://ryukcat.click/es/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A6840] transition-colors"
            >
              RyukCat
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
