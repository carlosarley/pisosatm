import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nosotros — Pisos ATM | Desde 1993",
  description:
    "Conoce la historia de Pisos ATM: más de 30 años instalando pisos de madera en Colombia. Familia, oficio y amor por la madera desde 1993.",
};

const timeline = [
  {
    year: "1993",
    title: "El comienzo",
    body: "Pisos ATM nace en Bogotá con una convicción simple: la madera bien trabajada dura toda la vida. Empezamos con un taller pequeño, herramientas propias y proyectos residenciales en la ciudad.",
  },
  {
    year: "2000",
    title: "Crecimiento en obra",
    body: "La reputación hecha trabajo a trabajo nos abrió las puertas de constructoras y edificios en Bogotá. Ampliamos el equipo y nos especializamos en escaleras y acabados de alto detalle.",
  },
  {
    year: "2010",
    title: "Expansión nacional",
    body: "Proyectos en Medellín, Cali, Barranquilla y ciudades intermedias. Llevamos el mismo estándar de trabajo de siempre — sin importar dónde esté la obra.",
  },
  {
    year: "2020",
    title: "Nueva generación",
    body: "La segunda generación de la familia se suma al negocio. Nuevas maderas, nuevas técnicas, los mismos valores: paciencia, precisión y respeto por el material.",
  },
  {
    year: "Hoy",
    title: "+30 años en pie",
    body: "Seguimos instalando, restaurando y terminando pisos en todo el país. Cada proyecto es distinto. El oficio sigue siendo el mismo.",
  },
];

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Garantía real",
    body: "Cada instalación tiene respaldo legal y acompañamiento post-venta. Si algo falla, volvemos sin cobrar.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "30 años de oficio",
    body: "No improvisamos. Tres décadas instalando madera nos dieron un criterio que no se aprende en un curso.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Equipo propio",
    body: "No subcontratamos. Quien instala su piso es nuestro equipo de planta — personas que llevan años trabajando con nosotros.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Detalle en todo",
    body: "Un piso bien hecho se nota en los rincones, en las juntas, en los guardaescobas. El detalle no es extra — es la base.",
  },
];

const woods = [
  { name: "Guayacán", note: "La más dura. Dura décadas sin desgastarse." },
  { name: "Granadillo", note: "Veta pronunciada. Para espacios que quieren personalidad." },
  { name: "Chanul", note: "Estable. Ideal para zonas de alto tráfico." },
  { name: "Carreto", note: "Color cálido. Funciona en clásico y contemporáneo." },
  { name: "Guaimaro", note: "Más accesible. Sin sacrificar dureza ni belleza." },
  { name: "Cedro", note: "Aromática y elegante. Favorita para escaleras." },
];

export default function NosotrosPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[#1C1209] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] bg-[url('/images/textura-madera-fondo.webp')] bg-cover" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-6 h-px bg-[#D4943A]" />
                <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Nuestra historia</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                Tres décadas<br />
                <span className="text-[#D4943A]">haciendo lo mismo</span><br />
                y haciéndolo bien.
              </h1>
              <p className="text-[#C4A882] text-lg leading-relaxed mb-8 max-w-lg">
                Pisos ATM nació en 1993 en Bogotá. No empezamos como empresa — empezamos como oficio. Un taller, unas herramientas y la convicción de que la madera bien trabajada no necesita presentación.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contacto"
                  className="bg-[#B5651D] text-white px-6 py-3 rounded font-semibold hover:bg-[#9A5418] transition-colors"
                >
                  Cotizar proyecto
                </Link>
                <Link
                  href="/pisos"
                  className="border border-[#B5651D] text-[#D4943A] px-6 py-3 rounded font-semibold hover:bg-[#B5651D]/10 transition-colors"
                >
                  Ver trabajos
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/images/pisos/collage-pisos-proyectos.jpeg"
                  alt="Proyectos de pisos de madera instalados por Pisos ATM en Colombia"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  quality={90}
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-[#B5651D] text-white px-6 py-4 rounded-xl shadow-xl">
                <p className="text-3xl font-bold leading-none">1993</p>
                <p className="text-xs text-[#F5DEB3] mt-1 uppercase tracking-wider">Fundados en Bogotá</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#B5651D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: "30+", label: "Años de experiencia" },
              { value: "2.000+", label: "Proyectos terminados" },
              { value: "6", label: "Especies de madera" },
              { value: "100%", label: "Equipo propio" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold">{s.value}</p>
                <p className="text-sm text-[#F5DEB3] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#2C1A0E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/textura-madera-fondo.webp')] bg-cover" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-px bg-[#D4943A]" />
              <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Cronología</span>
              <span className="w-6 h-px bg-[#D4943A]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Cómo llegamos hasta aquí</h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-[#3D2B1F] sm:-translate-x-px" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex gap-8 sm:gap-0 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`pl-16 sm:pl-0 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                    <div className={`bg-[#1C1209] rounded-xl p-5 shadow-lg border border-[#3D2B1F] ${i % 2 !== 0 ? "sm:ml-8" : "sm:mr-8"}`}>
                      <p className="text-[#D4943A] text-xs font-bold uppercase tracking-widest mb-1">{item.year}</p>
                      <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-[#A08060] text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-8 sm:left-1/2 top-5 -translate-x-1/2 w-4 h-4 rounded-full bg-[#B5651D] border-2 border-[#2C1A0E] shadow-md z-10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#1C1209]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-px bg-[#D4943A]" />
              <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Lo que nos define</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Por qué los clientes vuelven</h2>
            <p className="text-[#A08060] mt-3 text-sm max-w-lg leading-relaxed">
              No somos los más baratos. Somos los que hacen el trabajo bien desde la primera vez.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[#2C1A0E] rounded-xl p-6 border border-[#3D2B1F] hover:border-[#B5651D]/40 transition-colors">
                <div className="text-[#D4943A] mb-4">{v.icon}</div>
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-[#A08060] text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maderas */}
      <section className="py-24 bg-[#2C1A0E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/textura-madera-fondo.webp')] bg-cover" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-px bg-[#D4943A]" />
                <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">Las maderas que usamos</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Conocemos cada especie por su nombre
              </h2>
              <p className="text-[#A08060] text-sm leading-relaxed mb-8 max-w-lg">
                Colombia tiene algunas de las maderas más finas del mundo. Trabajamos con especies de origen controlado — maderas que duran décadas cuando se instalan correctamente.
              </p>
              <div className="space-y-3">
                {woods.map((w) => (
                  <div key={w.name} className="flex items-start gap-4 bg-[#1C1209] rounded-lg px-4 py-3 border border-[#3D2B1F]">
                    <span className="mt-0.5 w-2 h-2 rounded-full bg-[#B5651D] flex-shrink-0" />
                    <div>
                      <span className="text-white font-semibold text-sm">{w.name} — </span>
                      <span className="text-[#A08060] text-sm">{w.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative rounded-xl overflow-hidden shadow-lg col-span-2" style={{ aspectRatio: "16/7" }}>
                <Image
                  src="/images/pisos/piso-madera-comedor.jpeg"
                  alt="Piso de madera sólida instalado en comedor — Pisos ATM"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                  quality={88}
                />
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/images/escaleras/escalera-caracol-edificio-barandal-dorado.jpeg"
                  alt="Escalera de madera con barandal dorado — Pisos ATM"
                  fill
                  sizes="(max-width: 768px) 50vw, 22vw"
                  className="object-cover"
                  quality={88}
                />
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/images/pisos/piso-madera-brillante.jpeg"
                  alt="Piso de madera con acabado brillante — Pisos ATM"
                  fill
                  sizes="(max-width: 768px) 50vw, 22vw"
                  className="object-cover"
                  quality={88}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#B5651D]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿Listo para hablar de su proyecto?
          </h2>
          <p className="text-[#F5DEB3] text-lg mb-8">
            Más de 30 años instalando pisos en Colombia. Cuéntenos qué necesita y le damos un presupuesto sin compromiso.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contacto"
              className="bg-white text-[#B5651D] px-8 py-4 rounded font-bold hover:bg-[#F5EDE0] transition-colors text-lg"
            >
              Solicitar cotización
            </Link>
            <a
              href="https://wa.me/573103410331?text=Hola%2C+quiero+información+sobre+pisos+de+madera"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded font-bold hover:bg-white/10 transition-colors text-lg"
            >
              WhatsApp directo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
