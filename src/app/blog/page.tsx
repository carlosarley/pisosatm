import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import reader from "@/lib/reader";

export const metadata: Metadata = {
  title: "Blog — Pisos ATM | Guías, consejos y tips sobre pisos de madera",
  description:
    "Aprende cómo elegir, instalar, restaurar y mantener pisos de madera. Guías prácticas de los expertos de Pisos ATM con más de 30 años de experiencia en Colombia.",
};

function formatDate(dateStr: string | null) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const allPosts = await reader.collections.blog.all();
  const posts = allPosts
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "") * -1);

  const [featured, ...rest] = posts;
  if (!featured) return <p>No hay artículos publicados aún.</p>;

  return (
    <>
      {/* Header */}
      <section className="bg-[#2C1A0E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">
            <span className="w-6 h-px bg-[#D4943A]" />
            Conocimiento en madera
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 leading-tight">Blog</h1>
          <p className="text-[#C8A882] mt-4 text-base max-w-xl leading-relaxed">
            Más de 30 años instalando pisos nos han enseñado mucho. Aquí compartimos lo que sabemos para que tomes mejores decisiones.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Featured post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid lg:grid-cols-2 gap-0 overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow mb-12 bg-white border border-[#E8D9C4]"
          >
            <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                quality={88}
              />
            </div>
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#F5EDE0] text-[#B5651D] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {featured.category}
                </span>
                <span className="text-[#A08060] text-xs flex items-center gap-1">
                  <Clock size={12} />
                  {featured.readTime} lectura
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2C1A0E] mb-3 leading-tight group-hover:text-[#B5651D] transition-colors">
                {featured.title}
              </h2>
              <p className="text-[#5C3D20] text-sm leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A08060]">{formatDate(featured.date)}</span>
                <span className="text-[#B5651D] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Leer artículo <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>

          {/* Rest of posts */}
          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-[#E8D9C4] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      quality={85}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-[#F5EDE0] text-[#B5651D] text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-[#A08060] text-xs flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#2C1A0E] mb-2 leading-snug group-hover:text-[#B5651D] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-[#7A5C3E] text-xs leading-relaxed line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A08060]">{formatDate(post.date)}</span>
                      <span className="text-[#B5651D] text-xs font-semibold flex items-center gap-1 group-hover:gap-1.5 transition-all">
                        Leer <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-[#2C1A0E] py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#C8A882] mb-4">
            ¿Tienes un proyecto de pisos? Cuéntanos y te damos presupuesto sin costo.
          </p>
          <a
            href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B5651D] text-white px-6 py-3 rounded font-semibold hover:bg-[#9A5418] transition-colors text-sm"
          >
            Cotización gratis por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
