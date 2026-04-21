import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Cubiertas — Pisos ATM",
  description:
    "Instalación de cubiertas en WPC y madera tratada para techos, terrazas y espacios exteriores con alta durabilidad en Colombia.",
};

const images = [
  { src: "/images/cubiertas/cubierta-deck-gris-escalones.jpeg", alt: "Cubierta deck gris con escalones" },
  { src: "/images/cubiertas/cubierta-wpc-terraza-plantas.jpeg", alt: "Cubierta WPC con plantas" },
  { src: "/images/cubiertas/cubierta-deck-gris-edificio.jpeg", alt: "Cubierta deck en edificio" },
  { src: "/images/cubiertas/cubierta-deck-wpc-con-plantas.jpeg", alt: "Cubierta deck con jardines" },
  { src: "/images/cubiertas/cubierta-deck-gris-escalones-2.jpeg", alt: "Cubierta con escalones y pérgola" },
];

const features = [
  "Cubiertas en WPC de alta resistencia UV y humedad",
  "Cubiertas en madera tratada para exterior",
  "Terrazas en propiedad horizontal (penthouse, últimos pisos)",
  "Cubiertas con jardines verticales y zonas verdes integradas",
  "Diseño con niveles, escalones y zonas de descanso",
  "Instalación de sumideros y sistemas de drenaje",
  "Acabados en tonos grises, caoba y natural",
  "Garantía de impermeabilidad y resistencia estructural",
];

export default function CubiertasPage() {
  return (
    <CategoryPage
      title="Cubiertas"
      subtitle="WPC · Madera Tratada · Terrazas"
      description="Las cubiertas bien ejecutadas convierten una terraza sin uso en el lugar favorito de la casa. Instalamos cubiertas en WPC y madera tratada que soportan la lluvia, el sol y el paso de los años sin perder la estética. Trabajamos en proyectos residenciales y comerciales, integrando jardines, zonas de descanso y espacios de uso permanente."
      heroImage="/images/cubiertas/cubierta-deck-gris-edificio.jpeg"
      images={images}
      features={features}
    />
  );
}
