import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Phone, ArrowRight } from "lucide-react";
import reader from "@/lib/reader";
import BlogContent from "@/components/BlogContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await reader.collections.blog.list();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await reader.collections.blog.read(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Pisos ATM`,
    description: post.excerpt,
  };
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const [post, allPosts] = await Promise.all([
    reader.collections.blog.read(slug, { resolveLinkedFiles: true }),
    reader.collections.blog.all(),
  ]);

  if (!post) notFound();

  const related = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 2)
    .map(({ slug: s, entry }) => ({ slug: s, ...entry }));

  const document = post.content

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[340px] flex items-end overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1209]/95 via-[#1C1209]/50 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#A08060] text-sm mb-5 hover:text-[#D4B896] transition-colors"
          >
            <ArrowLeft size={15} />
            Volver al blog
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <span className="bg-[#B5651D] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-[#A08060] text-xs flex items-center gap-1">
              <Clock size={12} />
              {post.readTime} lectura
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Article */}
      <section className="py-14 bg-[#FDF8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12">
            {/* Content */}
            <article>
              <p className="text-[#A08060] text-sm mb-8 pb-6 border-b border-[#E8D9C4]">
                {formatDate(post.date)}
              </p>
              <div className="space-y-2">
                <BlogContent document={document} />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* CTA card */}
              <div className="bg-[#2C1A0E] rounded-xl p-6 sticky top-24">
                <p className="text-[#D4943A] text-xs font-bold uppercase tracking-wider mb-2">
                  ¿Tienes un proyecto?
                </p>
                <h3 className="text-white font-bold mb-3 text-lg leading-snug">
                  Cotización gratis, sin compromiso
                </h3>
                <p className="text-[#A08060] text-sm mb-5 leading-relaxed">
                  Visitamos tu espacio, medimos y te damos el precio — sin costo.
                </p>
                <a
                  href="https://wa.me/573103410331?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20de%20pisos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#B5651D] text-white px-5 py-3 rounded font-semibold hover:bg-[#9A5418] transition-colors text-sm w-full"
                >
                  <Phone size={15} />
                  Escribir por WhatsApp
                </a>
                <Link
                  href="/contacto"
                  className="flex items-center justify-center gap-1.5 mt-3 text-[#A08060] text-xs hover:text-[#D4B896] transition-colors"
                >
                  o enviar formulario <ArrowRight size={11} />
                </Link>
              </div>

              {/* Related posts */}
              {related.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#A08060] mb-4">
                    Más artículos
                  </h4>
                  <div className="space-y-4">
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/blog/${r.slug}`}
                        className="group flex gap-3 items-start"
                      >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={r.image}
                            alt={r.imageAlt}
                            fill
                            sizes="64px"
                            className="object-cover group-hover:scale-105 transition-transform"
                            quality={75}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#2C1A0E] leading-snug group-hover:text-[#B5651D] transition-colors line-clamp-2">
                            {r.title}
                          </p>
                          <p className="text-xs text-[#A08060] mt-1">{r.readTime} lectura</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
