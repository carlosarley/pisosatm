import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone, Star } from "lucide-react";
import AnimatedStats from "@/components/AnimatedStats";
import ScrollReveal from "@/components/ScrollReveal";
import VideoGallery from "@/components/VideoGallery";
import BeforeAfter from "@/components/BeforeAfter";
import HomeGallery from "@/components/HomeGallery";

const categories = [
  {
    title: "Pisos",
    description: "Instalación y restauración de pisos de madera sólida, parquet y laminado para hogares, oficinas y espacios deportivos.",
    image: "/images/pisos/piso-madera-brillante.jpeg",
    href: "/pisos",
    tag: "Más solicitado",
  },
  {
    title: "Escaleras",
    description: "Escaleras en madera con acabados a medida. Desde diseños clásicos hasta estructuras modernas con barandales de hierro.",
    image: "/images/escaleras/escalera-madera-sala-moderna.jpeg",
    href: "/escaleras",
    tag: null,
  },
  {
    title: "Deck",
    description: "Deck exterior en madera natural o WPC para terrazas, jardines, piscinas y áreas de descanso.",
    image: "/images/deck/deck-piscina-moderno.jpeg",
    href: "/deck",
    tag: null,
  },
  {
    title: "Cubiertas",
    description: "Cubiertas en WPC y madera tratada para techos, terrazas y espacios exteriores con alta durabilidad.",
    image: "/images/cubiertas/cubierta-deck-gris-edificio.jpeg",
    href: "/cubiertas",
    tag: null,
  },
  {
    title: "Guardaescobas",
    description: "Guardaescobas en madera que dan el acabado perfecto a cualquier espacio, en diferentes maderas y colores.",
    image: "/images/guardaescobas/guardaescobas-sala-madera.jpeg",
    href: "/guardaescobas",
    tag: null,
  },
  {
    title: "Carpintería",
    description: "Trabajos de carpintería fina: mesas, muebles, revestimientos y suministro de maderas seleccionadas.",
    image: "/images/carpinteria/carpinteria-mesa-madera-maciza.jpeg",
    href: "/contacto",
    tag: null,
  },
];

const stats = [
  { value: "30+", label: "Años en el sector — desde 1993" },
  { value: "500+", label: "Proyectos terminados" },
  { value: "100%", label: "Garantía legal en cada trabajo" },
  { value: "32", label: "Ciudades en Colombia" },
];

const steps = [
  {
    number: "01",
    title: "Visita sin costo",
    description: "Vamos a tu espacio, revisamos el sustrato, la humedad y las condiciones del lugar. Sin cobro, sin compromiso.",
  },
  {
    number: "02",
    title: "Diagnóstico y propuesta",
    description: "Te recomendamos la especie, el acabado y el proceso adecuado. Presupuesto detallado en menos de 24 horas.",
  },
  {
    number: "03",
    title: "Instalación o restauración",
    description: "Nuestro equipo trabaja con precisión y cuidado. Respetamos los tiempos acordados y mantenemos el espacio limpio.",
  },
  {
    number: "04",
    title: "Entrega con garantía",
    description: "Entregamos el trabajo terminado, con garantía legal escrita. Te explicamos el mantenimiento para que dure décadas.",
  },
];

const reasons = [
  "Desde 1993 en el sector — más de 30 años de experiencia",
  "Maderas colombianas premium: guayacán, granadillo, carreto, guaimaro",
  "Pisos deportivos, residenciales y comerciales",
  "Garantía legal en todos nuestros trabajos",
  "Presupuesto sin costo y sin compromiso",
  "Servicio en todo el territorio colombiano",
];

const testimonials = [
  {
    name: "Jorge Camacho",
    role: "Propietario de vivienda",
    city: "Bogotá",
    text: "Llevaba años con el piso rayado y opaco. Lo lijaron y re-barnizaron en un día y medio. La diferencia es brutal — se ve como recién instalado. El equipo llegó a tiempo y dejó todo limpio.",
    stars: 5,
  },
  {
    name: "Valentina Ríos",
    role: "Arquitecta de interiores",
    city: "Medellín",
    text: "Los incluyo en todos mis proyectos residenciales. Tienen criterio propio — no solo instalan lo que uno pide, sino que sugieren cuando algo no va a quedar bien. Eso vale mucho en obra.",
    stars: 5,
  },
  {
    name: "Felipe Suárez",
    role: "Director del club",
    city: "Club Los Arrayanes, Cali",
    text: "Instalaron la duela de nuestra cancha de baloncesto. Proceso técnico, certificado y dentro del presupuesto. Llevamos cuatro años y la cancha aguanta la actividad diaria sin problemas.",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <Image
          src="/images/textura-madera-fondo.webp"
          alt="Piso de madera de alta calidad — Pisos ATM Colombia"
          fill
          sizes="100vw"
          className="object-cover scale-105"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1209]/95 via-[#1C1209]/65 to-[#1C1209]/10" />

        {/* Decorative vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B5651D] to-transparent opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#D4943A]" />
              <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.2em]">
                Pisos · Escaleras · Deck · Cubiertas
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-2 tracking-tight">
              Arte y
            </h1>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-2 tracking-tight">
              tecnología
            </h1>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-8 tracking-tight">
              <span className="text-[#D4943A]">en madera.</span>
            </h1>

            <p className="text-lg text-[#C8A882] leading-relaxed mb-10 max-w-lg">
              Desde 1993 instalamos y restauramos pisos de madera que duran décadas.
              Trabajamos con las mejores especies colombianas y los acabados que tu espacio merece.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#B5651D] text-white px-8 py-4 rounded font-semibold hover:bg-[#9A5418] transition-all duration-200 text-base shadow-lg shadow-[#B5651D]/30 hover:shadow-xl hover:shadow-[#B5651D]/40 hover:-translate-y-0.5"
              >
                <Phone size={18} />
                Pedir cotización gratis
              </a>
              <Link
                href="/pisos"
                className="inline-flex items-center justify-center gap-2 border border-[#D4B896]/60 text-[#D4B896] px-8 py-4 rounded font-semibold hover:bg-white/10 hover:border-[#D4B896] transition-colors text-base"
              >
                Ver trabajos
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
              {["Desde 1993", "Garantía legal", "Toda Colombia"].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-[#D4943A]" />
                  <span className="text-xs text-[#A08060] font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#A08060]">
          <span className="text-xs uppercase tracking-widest opacity-60">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#A08060] to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── STATS ANIMADOS ── */}
      <section className="bg-[#1C1209] border-t border-[#3D2B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedStats stats={stats} />
        </div>
      </section>

      {/* ── CATEGORÍAS ── */}
      <section className="py-24 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-px bg-[#B5651D]" />
                  <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Lo que hacemos</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E] leading-tight">
                  Cada proyecto,<br className="hidden sm:block" /> una obra de arte.
                </h2>
              </div>
              <Link
                href="/contacto"
                className="shrink-0 text-sm text-[#B5651D] font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              >
                Ver todos los servicios <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 80} direction="up">
                <Link
                  href={cat.href}
                  className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 block"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={`${cat.title} — Pisos ATM Colombia`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      quality={85}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1209] via-[#1C1209]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {cat.tag && (
                      <span className="absolute top-4 left-4 bg-[#B5651D] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {cat.tag}
                      </span>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-white text-2xl font-bold mb-1">{cat.title}</h3>
                      <p className="text-[#C8A882] text-sm leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white px-5 py-3 border border-[#E8D9C4] border-t-0 flex items-center justify-between">
                    <p className="text-[#5C3D20] text-xs leading-relaxed line-clamp-1">{cat.description}</p>
                    <span className="text-[#B5651D] ml-3 flex-shrink-0 group-hover:translate-x-1 transition-transform">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CÓMO TRABAJAMOS ── */}
      <section className="py-24 bg-[#F5EDE0] relative overflow-hidden">
        {/* Big decorative number in background */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-bold leading-none select-none pointer-events-none"
          style={{ color: "rgba(181,101,29,0.05)" }}
          aria-hidden="true"
        >
          ATM
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-14">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#B5651D]" />
                <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Nuestro proceso</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E] leading-tight">
                Así trabajamos
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 100} direction="up">
                <div className="relative">
                  {/* Connector line between steps */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-[#D4B896] z-0" style={{ width: "calc(100% - 4rem)", left: "4rem" }} />
                  )}
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-[#2C1A0E] flex items-center justify-center mb-5 shadow-md">
                      <span className="text-[#D4943A] text-lg font-bold">{step.number}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#2C1A0E] mb-2">{step.title}</h3>
                    <p className="text-[#5C3D20] text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-12 text-center">
              <a
                href="https://wa.me/573103410331?text=Hola%2C%20quiero%20agendar%20una%20visita%20sin%20costo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#B5651D] text-white px-8 py-3.5 rounded font-semibold hover:bg-[#9A5418] transition-all duration-200 text-sm shadow-md hover:-translate-y-0.5"
              >
                <Phone size={16} />
                Agendar visita sin costo
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── POR QUÉ NOSOTROS ── */}
      <section className="py-24 bg-[#2C1A0E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] bg-[url('/images/textura-madera-fondo.webp')] bg-cover mix-blend-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-6 h-px bg-[#D4943A]" />
                  <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Nuestra diferencia</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2 mb-6 leading-tight">
                  Maestros del oficio.<br />
                  <span className="text-[#D4943A]">No solo instaladores.</span>
                </h2>
                <p className="text-[#C8A882] leading-relaxed mb-10 text-base">
                  Cada piso que instalamos o restauramos lleva detrás años de conocimiento en maderas,
                  técnicas de acabado y el detalle que solo da la experiencia real. Desde canchas deportivas
                  hasta residencias de lujo — el nivel de exigencia es el mismo.
                </p>
                <ul className="space-y-4">
                  {reasons.map((r) => (
                    <li key={r} className="flex items-start gap-4 text-[#D4B896]">
                      <CheckCircle size={17} className="text-[#D4943A] mt-0.5 flex-shrink-0" />
                      <span className="text-sm leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/573103410331"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 mt-10 bg-[#B5651D] text-white px-7 py-3.5 rounded font-semibold hover:bg-[#9A5418] transition-all duration-200 text-sm hover:-translate-y-0.5"
                >
                  <Phone size={16} />
                  Habla con nosotros
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="relative h-[420px] lg:h-[520px] rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/pisos/piso-madera-sala-clara.jpeg"
                    alt="Trabajo terminado de Pisos ATM — piso madera sala residencial Colombia"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    quality={90}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1209]/40 to-transparent" />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-5 -left-5 bg-[#B5651D] text-white rounded-xl p-5 shadow-xl">
                  <p className="text-3xl font-bold leading-none tabular-nums">30+</p>
                  <p className="text-xs mt-1 opacity-90 font-medium">años de experiencia</p>
                </div>
                {/* Corner accent */}
                <div className="absolute -top-3 -right-3 w-24 h-24 border-2 border-[#B5651D]/40 rounded-xl pointer-events-none" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── NUESTRAS MADERAS ── */}
      <section className="py-24 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#B5651D]" />
                <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Especies que trabajamos</span>
                <span className="w-6 h-px bg-[#B5651D]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E]">Las mejores maderas de Colombia</h2>
              <p className="text-[#7A5C3E] mt-3 text-sm max-w-md mx-auto">
                Seleccionamos cada especie por su dureza, estabilidad y comportamiento en el tiempo.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Guayacán", note: "Dureza extrema. Dura décadas.", icon: "🌳" },
              { name: "Granadillo", note: "Veta llamativa. Gran carácter.", icon: "🪵" },
              { name: "Chanul", note: "Muy estable. Alto tráfico.", icon: "🏗️" },
              { name: "Carreto", note: "Color cálido y versátil.", icon: "🎨" },
              { name: "Guaimaro", note: "Accesible. Dura y hermosa.", icon: "🌿" },
              { name: "Cedro", note: "Elegante. Ideal en escaleras.", icon: "✨" },
            ].map((w, i) => (
              <ScrollReveal key={w.name} delay={i * 60} direction="up">
                <div className="bg-white border border-[#E8D9C4] rounded-xl p-5 text-center hover:border-[#B5651D] hover:shadow-md transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4943A] to-[#7A3A0A] mx-auto mb-3 flex items-center justify-center shadow-sm">
                    <span className="text-white font-bold text-lg leading-none">{w.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-bold text-[#2C1A0E] text-sm mb-1 group-hover:text-[#B5651D] transition-colors">{w.name}</h3>
                  <p className="text-[#A08060] text-xs leading-snug">{w.note}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <p className="text-center text-xs text-[#A08060] mt-8">
              ¿No sabe qué madera elegir? Le asesoramos sin costo.{" "}
              <a href="https://wa.me/573103410331" target="_blank" rel="noopener noreferrer" className="text-[#B5651D] font-semibold hover:underline">
                Escribir por WhatsApp →
              </a>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── GALERÍA EDITORIAL ── */}
      <section className="py-24 bg-[#F5EDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-px bg-[#B5651D]" />
                  <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Trabajos realizados</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E]">
                  Proyectos recientes
                </h2>
              </div>
              <Link href="/pisos" className="shrink-0 text-sm text-[#B5651D] font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Ver galería completa <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <HomeGallery />
        </div>
      </section>

      {/* ── ANTES Y DESPUÉS ── */}
      <section className="py-24 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#B5651D]" />
                <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Transformaciones reales</span>
                <span className="w-6 h-px bg-[#B5651D]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E]">
                Antes y después
              </h2>
              <p className="text-[#7A5C3E] mt-3 text-sm max-w-md mx-auto">
                Arrastra el divisor para ver la diferencia. Así quedan los espacios cuando terminamos.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={0} direction="left">
              <BeforeAfter
                label="Escalón — instalación de madera"
                before={{
                  src: "/images/guardaescobas/escalon-antes-instalacion-madera.jpeg",
                  alt: "Escalón de concreto sin madera — antes de la instalación",
                }}
                after={{
                  src: "/images/guardaescobas/escalon-despues-instalacion-madera.jpeg",
                  alt: "Escalón terminado con madera natural — después de Pisos ATM",
                }}
              />
            </ScrollReveal>
            <ScrollReveal delay={120} direction="right">
              <div className="flex flex-col justify-center h-full space-y-6 py-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#2C1A0E] mb-3 leading-tight">
                    La diferencia la hace la madera.
                  </h3>
                  <p className="text-[#5C3D20] text-base leading-relaxed">
                    Un escalón de concreto sin terminar versus el mismo escalón con madera natural bien instalada. No es solo estética — es la sensación al pisarlo, el sonido, la durabilidad.
                  </p>
                </div>
                <ul className="space-y-3">
                  {[
                    "Instalación sobre escalones existentes en concreto o ladrillo",
                    "Sin demoler ni rehacer la estructura",
                    "Resultado en 1-2 días de trabajo",
                    "Madera con garantía legal escrita",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[#5C3D20] text-sm">
                      <CheckCircle size={15} className="text-[#B5651D] mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20instalaci%C3%B3n%20de%20madera%20en%20mis%20escalones"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B5651D] text-white px-6 py-3 rounded font-semibold hover:bg-[#9A5418] transition-all hover:-translate-y-0.5 text-sm w-fit"
                >
                  <Phone size={15} />
                  Cotizar mi proyecto
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── VIDEOS ── */}
      <VideoGallery />

      {/* ── TESTIMONIOS ── */}
      <section className="py-24 bg-[#FDF8F0] relative overflow-hidden">
        {/* Decorative quote mark */}
        <div
          className="absolute top-8 left-8 text-[12rem] font-serif leading-none select-none pointer-events-none"
          style={{ color: "rgba(181,101,29,0.07)" }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#B5651D]" />
                <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Lo que dicen de nosotros</span>
                <span className="w-6 h-px bg-[#B5651D]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E]">
                Clientes satisfechos
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100} direction="up">
                <div className="bg-white border border-[#E8D9C4] rounded-xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative">
                  <span className="absolute top-5 right-6 text-7xl font-serif text-[#E8D9C4] leading-none select-none" aria-hidden="true">
                    &ldquo;
                  </span>

                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.stars }).map((_, idx) => (
                      <Star key={idx} size={13} className="text-[#D4943A] fill-[#D4943A]" />
                    ))}
                  </div>

                  <p className="text-[#5C3D20] leading-relaxed text-sm flex-1 relative z-10 mb-6">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#F0E4D0]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B5651D] to-[#7A3A0A] flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-[#2C1A0E] text-sm">{t.name}</p>
                      <p className="text-[#B5651D] text-xs">{t.role} · {t.city}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-[#FDF8F0]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "¿Cuánto cuesta instalar piso de madera en Colombia?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "El costo varía según la especie de madera, el área y la dificultad del trabajo. En Pisos ATM hacemos la visita de diagnóstico sin costo y entregamos un presupuesto detallado en 24 horas. El precio incluye materiales, mano de obra y garantía.",
                  },
                },
                {
                  "@type": "Question",
                  name: "¿Qué madera es mejor para piso?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Depende del uso y el espacio. Para alto tráfico recomendamos guayacán o chanul. Para espacios residenciales el granadillo y el carreto dan un resultado muy elegante. Le asesoramos según su proyecto específico.",
                  },
                },
                {
                  "@type": "Question",
                  name: "¿Cuánto dura un piso de madera?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Un piso de madera sólida bien instalado y con mantenimiento básico puede durar 30, 50 o más años. Muchos de los pisos que restauramos tienen entre 20 y 40 años y quedan como nuevos después del proceso de lijado y re-barnizado.",
                  },
                },
                {
                  "@type": "Question",
                  name: "¿Se puede instalar piso de madera sobre piso existente?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "En muchos casos sí. Evaluamos las condiciones del sustrato, la altura disponible y la humedad antes de recomendar la mejor solución. En algunos casos instalamos flotante o vinílico sobre piso existente sin necesidad de demoler.",
                  },
                },
                {
                  "@type": "Question",
                  name: "¿Hacen trabajos en toda Colombia?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Sí. Llevamos proyectos a Bogotá, Medellín, Cali, Barranquilla, Bucaramanga y más de 32 ciudades en todo el país. Contáctenos para coordinar la visita a su ciudad.",
                  },
                },
              ],
            }),
          }}
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#B5651D]" />
                <span className="text-[#B5651D] text-xs font-bold uppercase tracking-[0.15em]">Preguntas frecuentes</span>
                <span className="w-6 h-px bg-[#B5651D]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1A0E]">
                Lo que más nos preguntan
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {[
              {
                q: "¿Cuánto cuesta instalar piso de madera?",
                a: "Varía según la especie, el área y la dificultad del trabajo. Hacemos la visita de diagnóstico sin costo y entregamos presupuesto detallado en 24 horas. El precio incluye materiales, mano de obra y garantía.",
              },
              {
                q: "¿Qué madera es mejor para mi espacio?",
                a: "Depende del uso. Para alto tráfico recomendamos guayacán o chanul. Para espacios residenciales, granadillo o carreto dan un resultado muy elegante. Le asesoramos sin costo según su proyecto.",
              },
              {
                q: "¿Cuánto dura un piso de madera?",
                a: "Un piso sólido bien instalado y con mantenimiento básico dura 30, 50 años o más. Restauramos pisos de 20-40 años que quedan como nuevos después del lijado y re-barnizado.",
              },
              {
                q: "¿Pueden instalar sobre el piso existente?",
                a: "En muchos casos sí. Evaluamos sustrato, altura y humedad antes de recomendar la mejor solución. A veces instalamos flotante o vinílico sobre piso existente sin demoler.",
              },
              {
                q: "¿Hacen trabajos fuera de Bogotá?",
                a: "Sí. Cubrimos más de 32 ciudades: Medellín, Cali, Barranquilla, Bucaramanga y más. Contáctenos para coordinar la visita a su ciudad.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 60} direction="up">
                <details className="group bg-white border border-[#E8D9C4] rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none font-semibold text-[#2C1A0E] hover:text-[#B5651D] transition-colors gap-4 select-none">
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <span className="text-[#B5651D] flex-shrink-0 group-open:rotate-45 transition-transform duration-200">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-6 pb-5 text-sm text-[#5C3D20] leading-relaxed border-t border-[#F0E4D0] pt-4 mt-0">
                    {item.a}
                  </p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/deck/deck-piscina-moderno.jpeg"
          alt="Deck de madera junto a piscina — Pisos ATM Colombia"
          fill
          sizes="100vw"
          className="object-cover scale-105"
          quality={80}
        />
        <div className="absolute inset-0 bg-[#1C1209]/88" />

        {/* Decorative rings */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#B5651D]/10 rounded-full pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#B5651D]/10 rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#D4943A]" />
              <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Empieza hoy</span>
              <span className="w-6 h-px bg-[#D4943A]" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 leading-tight">
              ¿Listo para transformar<br />tu espacio?
            </h2>
            <p className="text-[#C8A882] mb-10 text-base max-w-lg mx-auto leading-relaxed">
              Cuéntanos tu proyecto. Visitamos, medimos y te damos un presupuesto sin costo y sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#B5651D] text-white px-8 py-4 rounded font-bold text-base hover:bg-[#9A5418] transition-all duration-200 shadow-lg shadow-[#B5651D]/30 hover:-translate-y-0.5"
              >
                <Phone size={18} />
                Hablar por WhatsApp
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 border border-[#D4B896]/60 text-[#D4B896] px-8 py-4 rounded font-semibold hover:bg-white/10 transition-colors text-base"
              >
                Enviar un mensaje
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
