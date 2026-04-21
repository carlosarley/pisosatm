import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const socialLinks = [
  { href: "https://www.instagram.com/pisos_atm/", label: "Instagram", path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8c1.99 0 3.6-1.61 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3z" },
  { href: "https://www.facebook.com/pisos.atm.5", label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { href: "https://www.linkedin.com/in/pisos-atm-84927a18b/", label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zm2-7a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2z" },
  { href: "https://x.com/PISOSATM", label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
];

export const metadata: Metadata = {
  title: "Contacto — Pisos ATM",
  description:
    "Contáctanos para cotizar tu proyecto de pisos de madera, deck, escaleras o cubiertas. Respondemos rápido por WhatsApp.",
};

export default function ContactoPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#2C1A0E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#B5651D] text-sm font-semibold uppercase tracking-widest">
            Hablemos
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">Contacto</h1>
          <p className="text-[#D4B896] mt-4 text-lg max-w-xl">
            Cuéntanos tu proyecto. Visitamos, medimos y te damos el presupuesto — sin costo y sin compromiso.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-[#2C1A0E] mb-6">Envíanos un mensaje</h2>
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#2C1A0E] mb-6">
                  O contáctanos directamente
                </h2>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="https://wa.me/573103410331"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-white border border-[#E8D9C4] rounded hover:border-[#B5651D] transition-colors group"
                    >
                      <div className="w-10 h-10 bg-[#F5EDE0] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#B5651D] transition-colors">
                        <Phone size={18} className="text-[#B5651D] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-[#A08060] mb-0.5">WhatsApp / Teléfono</p>
                        <p className="font-semibold text-[#2C1A0E]">+57 310 341 0331</p>
                        <p className="text-xs text-[#A08060] mt-0.5">(091) 441 6979</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <div className="flex items-start gap-4 p-4 bg-white border border-[#E8D9C4] rounded">
                      <div className="w-10 h-10 bg-[#F5EDE0] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Mail size={18} className="text-[#B5651D]" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-[#A08060] mb-1">Correo electrónico</p>
                        <a href="mailto:servicioalcliente@pisosatm.com" className="block font-semibold text-[#2C1A0E] hover:text-[#B5651D] transition-colors">servicioalcliente@pisosatm.com</a>
                        <a href="mailto:pisosatm@hotmail.com" className="block text-sm text-[#2C1A0E] hover:text-[#B5651D] transition-colors">pisosatm@hotmail.com</a>
                        <a href="mailto:pisosatm@gmail.com" className="block text-sm text-[#2C1A0E] hover:text-[#B5651D] transition-colors">pisosatm@gmail.com</a>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-center gap-4 p-4 bg-white border border-[#E8D9C4] rounded">
                    <div className="w-10 h-10 bg-[#F5EDE0] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-[#B5651D]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A08060] mb-0.5">Cobertura</p>
                      <p className="font-semibold text-[#2C1A0E]">Colombia</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-lg font-bold text-[#2C1A0E] mb-4">Síguenos</h3>
                <div className="flex gap-3">
                  {socialLinks.map(({ href, path, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-11 h-11 flex items-center justify-center bg-white border border-[#E8D9C4] rounded hover:bg-[#B5651D] hover:border-[#B5651D] hover:text-white text-[#B5651D] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick CTA */}
              <div className="bg-[#2C1A0E] rounded-lg p-6 text-center">
                <p className="text-[#D4B896] text-sm mb-4">
                  ¿Prefieres una respuesta rápida? Escríbenos por WhatsApp y te respondemos en minutos.
                </p>
                <a
                  href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B5651D] text-white px-6 py-3 rounded font-semibold hover:bg-[#9A5418] transition-colors text-sm"
                >
                  <Phone size={16} />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Google Maps */}
      <section className="bg-[#FDF8F0] pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E8D9C4] rounded-xl overflow-hidden shadow-sm">
            <div className="bg-[#2C1A0E] px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#B5651D]/20 rounded-full flex items-center justify-center">
                <MapPin size={16} className="text-[#D4943A]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Cobertura nacional</p>
                <p className="text-[#A08060] text-xs">Bogotá y toda Colombia</p>
              </div>
            </div>
            <iframe
              src="https://maps.google.com/maps?q=Pisos+ATM+Bogota+Colombia&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Pisos ATM en Bogotá, Colombia"
            />
          </div>
        </div>
      </section>
    </>
  );
}
