import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";

interface CategoryPageProps {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  images: { src: string; alt: string }[];
  features: string[];
}

export default function CategoryPage({
  title,
  subtitle,
  description,
  heroImage,
  images,
  features,
}: CategoryPageProps) {
  const featuredImages = images.slice(0, 1);
  const restImages = images.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src={heroImage}
          alt={`${title} — Pisos ATM`}
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1209]/95 via-[#1C1209]/50 to-[#1C1209]/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#A08060] text-sm mb-5 hover:text-[#D4B896] transition-colors"
          >
            <ArrowLeft size={15} />
            Volver al inicio
          </Link>
          <span className="inline-flex items-center gap-2 text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em] mb-3">
            <span className="w-6 h-px bg-[#D4943A]" />
            {subtitle}
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight">{title}</h1>
        </div>
      </section>

      {/* Description + Features */}
      <section className="py-20 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-[#4A3018] text-lg leading-relaxed mb-8">
                {description}
              </p>
              <a
                href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#B5651D] text-white px-7 py-3.5 rounded font-semibold hover:bg-[#9A5418] transition-colors text-sm shadow-md shadow-[#B5651D]/20"
              >
                <Phone size={17} />
                Solicitar presupuesto gratis
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-1.5 ml-4 text-[#B5651D] text-sm font-semibold hover:gap-2.5 transition-all"
              >
                o envía un mensaje <ArrowRight size={14} />
              </Link>
            </div>

            <div className="bg-white rounded-xl border border-[#E8D9C4] p-7 shadow-sm">
              <h2 className="text-lg font-bold text-[#2C1A0E] mb-5 flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#B5651D]" />
                ¿Qué incluye este servicio?
              </h2>
              <ul className="space-y-3.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[#4A3018]">
                    <CheckCircle size={16} className="text-[#B5651D] mt-0.5 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {images.length > 0 && (
        <section className="py-20 bg-[#F5EDE0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="inline-flex items-center gap-2 text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">
                <span className="w-6 h-px bg-[#B5651D]" />
                Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2C1A0E] mt-2">
                Trabajos realizados
              </h2>
            </div>

            {/* Featured first image */}
            {featuredImages.length > 0 && (
              <div className="relative w-full h-72 sm:h-96 overflow-hidden rounded-xl mb-3 shadow-md">
                <Image
                  src={featuredImages[0].src}
                  alt={featuredImages[0].alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover hover:scale-102 transition-transform duration-700"
                  quality={90}
                />
              </div>
            )}

            {/* Rest as grid */}
            {restImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {restImages.map((img) => (
                  <div key={img.src} className="relative aspect-square overflow-hidden rounded-xl shadow-sm">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      quality={85}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-16 overflow-hidden bg-[#2C1A0E]">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/textura-madera-fondo.webp')] bg-cover mix-blend-overlay" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            ¿Quieres {title.toLowerCase()} para tu proyecto?
          </h2>
          <p className="text-[#C8A882] mb-8 text-sm max-w-md mx-auto leading-relaxed">
            Visitamos tu espacio, medimos y te entregamos un presupuesto sin costo ni compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#B5651D] text-white px-8 py-4 rounded font-bold hover:bg-[#9A5418] transition-colors text-sm shadow-lg shadow-[#B5651D]/30"
            >
              <Phone size={18} />
              Contáctanos por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 border border-[#D4B896]/50 text-[#D4B896] px-8 py-4 rounded font-semibold hover:bg-white/10 transition-colors text-sm"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
