"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

const galleryImages = [
  { src: "/images/pisos/piso-parquet-geometrico.jpeg", alt: "Piso parquet geométrico en espiga — Pisos ATM Colombia", label: "Parquet geométrico", featured: true },
  { src: "/images/deck/deck-jardin-exterior.jpeg", alt: "Deck exterior en jardín — Pisos ATM", label: "Deck jardín" },
  { src: "/images/escaleras/escalera-madera-barandal-hierro.jpeg", alt: "Escalera de madera con barandal de hierro", label: "Escalera" },
  { src: "/images/pisos/piso-madera-comedor.jpeg", alt: "Piso de madera instalado en comedor", label: "Sala-comedor" },
  { src: "/images/pisos/piso-cancha-deportiva-1.jpeg", alt: "Cancha deportiva en madera — Pisos ATM", label: "Cancha deportiva" },
  { src: "/images/deck/deck-madera-sendero-jardin.jpeg", alt: "Sendero deck en jardín exterior", label: "Sendero deck" },
  { src: "/images/cubiertas/cubierta-wpc-terraza-plantas.jpeg", alt: "Cubierta WPC en terraza con plantas", label: "Cubierta WPC" },
];

export default function HomeGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i === null ? 0 : (i - 1 + galleryImages.length) % galleryImages.length));
  const next = () => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % galleryImages.length));

  const [featured, ...rest] = galleryImages;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Big featured */}
        <button
          className="col-span-2 row-span-2 focus:outline-none focus:ring-2 focus:ring-[#B5651D] rounded-xl"
          onClick={() => open(0)}
          aria-label={featured.label}
        >
          <div className="relative w-full min-h-[280px] h-full overflow-hidden rounded-xl group">
            <Image
              src={featured.src}
              alt={featured.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
              quality={88}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1209]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-sm font-semibold bg-[#B5651D]/90 px-3 py-1 rounded-full">
                {featured.label}
              </span>
            </div>
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </div>
          </div>
        </button>

        {rest.map((img, i) => (
          <button
            key={img.src}
            className="focus:outline-none focus:ring-2 focus:ring-[#B5651D] rounded-xl"
            onClick={() => open(i + 1)}
            aria-label={img.label}
          >
            <div className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-[1.06] transition-transform duration-700"
                quality={85}
              />
              <div className="absolute inset-0 bg-[#1C1209]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-2 left-2 text-white text-xs font-semibold bg-[#B5651D]/90 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {img.label}
              </span>
              <span className="absolute top-2 right-2 w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          current={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}
