import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Pisos de Madera — Pisos ATM",
  description:
    "Instalación y restauración de pisos de madera sólida, parquet y laminado para hogares, oficinas y recintos deportivos en Colombia.",
};

const images = [
  { src: "/images/pisos/piso-madera-brillante.jpeg", alt: "Piso de madera brillante instalado por Pisos ATM" },
  { src: "/images/pisos/piso-parquet-geometrico.jpeg", alt: "Parquet geométrico de madera con diseño en espiga" },
  { src: "/images/pisos/piso-madera-restaurante.jpeg", alt: "Piso de madera instalado en restaurante comercial" },
  { src: "/images/pisos/piso-cancha-deportiva-1.jpeg", alt: "Cancha deportiva de madera instalada por Pisos ATM" },
  { src: "/images/pisos/piso-cancha-deportiva-2.jpeg", alt: "Cancha deportiva de madera — piso de alto tráfico" },
  { src: "/images/pisos/piso-pino-natural.jpeg", alt: "Piso de pino natural con acabado en barniz" },
  { src: "/images/pisos/piso-madera-sala-clara.jpeg", alt: "Piso de madera clara en sala de estar residencial" },
  { src: "/images/pisos/piso-madera-comedor.jpeg", alt: "Piso de madera instalado en comedor familiar" },
  { src: "/images/pisos/piso-parquet-mosaico.jpeg", alt: "Parquet mosaico en madera colombiana" },
  { src: "/images/pisos/piso-madera-oscuro.jpeg", alt: "Piso de madera oscura tipo granadillo o guayacán" },
  { src: "/images/pisos/piso-laminado-dormitorio.jpeg", alt: "Piso laminado instalado en dormitorio" },
  { src: "/images/pisos/collage-pisos-proyectos.jpeg", alt: "Collage de proyectos de pisos de madera realizados por Pisos ATM" },
  { src: "/images/pisos/piso-madera-corredor.jpeg", alt: "Piso de madera instalado en corredor de vivienda" },
  { src: "/images/pisos/piso-madera-recien-terminado.jpeg", alt: "Piso de madera recién terminado con barniz brillante" },
  { src: "/images/pisos/piso-parquet-cuadrado.jpeg", alt: "Parquet cuadrado instalado en espacio residencial" },
  { src: "/images/pisos/piso-madera-recien-instalado.jpeg", alt: "Piso de madera recién instalado — Pisos ATM Colombia" },
];

const features = [
  "Instalación de piso de madera sólida: chanul, cedro, roble, pino y más",
  "Restauración de pisos antiguos: lijado, sellado y barnizado",
  "Instalación de pisos laminados y vinílicos",
  "Pisos deportivos para canchas de baloncesto, fútbol de salón y gimnasios",
  "Pisos en espiga, parquet, mosaico y diseños personalizados",
  "Aplicación de barniz brillante, satinado o mate según tu preferencia",
  "Reparación de tablas sueltas, grietas y daños por humedad",
  "Asesoría en selección de especie y acabado para cada espacio",
];

export default function PisosPage() {
  return (
    <CategoryPage
      title="Pisos de Madera"
      subtitle="Instalación · Restauración · Mantenimiento"
      description="Un buen piso de madera no es un detalle — es lo que define el carácter de un espacio. Instalamos desde pisos residenciales con maderas nobles hasta canchas deportivas de alto rendimiento. Cada trabajo lleva el mismo nivel de exigencia: preparación del sustrato, selección correcta de la madera y acabados duraderos que resisten el paso del tiempo."
      heroImage="/images/pisos/piso-madera-brillante.jpeg"
      images={images}
      features={features}
    />
  );
}
