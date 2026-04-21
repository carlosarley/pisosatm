import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Escaleras de Madera — Pisos ATM",
  description:
    "Instalación de escaleras en madera con acabados a medida. Diseños clásicos y modernos con barandales para hogares y edificios en Colombia.",
};

const images = [
  { src: "/images/escaleras/escalera-caracol-edificio-barandal-dorado.jpeg", alt: "Escalera caracol de madera con barandal dorado en edificio — Pisos ATM" },
  { src: "/images/escaleras/escalera-caracol-edificio-vista-lateral.jpeg", alt: "Vista lateral de escalera caracol en madera con ladrillo a la vista" },
  { src: "/images/escaleras/escalera-caracol-madera-vista-cenital.jpeg", alt: "Vista cenital de escalera caracol en madera rojiza — detalle de peldaños" },
  { src: "/images/escaleras/escalera-caracol-peldanos-madera-detalle.jpeg", alt: "Detalle de peldaños en madera de escalera caracol con barandal dorado" },
  { src: "/images/escaleras/escalera-madera-sala-moderna.jpeg", alt: "Escalera de madera en sala moderna — instalación Pisos ATM" },
  { src: "/images/escaleras/escalera-madera-barandal-hierro.jpeg", alt: "Escalera de madera con barandal de hierro forjado" },
  { src: "/images/escaleras/escalera-piso-laminado.jpeg", alt: "Escalera con piso laminado instalado por Pisos ATM" },
  { src: "/images/escaleras/escalera-piso-madera-corredor.jpeg", alt: "Escalera de madera en corredor de vivienda" },
  { src: "/images/escaleras/escalera-piso-madera-sala.jpeg", alt: "Escalera de madera con vista a sala de estar" },
];

const features = [
  "Instalación de escaleras en madera sólida: chanul, cedro, guayacán y más",
  "Diseño y fabricación a medida según las dimensiones del espacio",
  "Barandales en madera, hierro o combinados",
  "Escaleras rectas, en L, en U y de caracol",
  "Acabados en barniz brillante, satinado o lacado",
  "Restauración de escaleras existentes: lijado y re-acabado",
  "Combinación de madera con otros materiales: vidrio, acero, concreto",
  "Instalación de guardaescobas a juego con la escalera",
];

export default function EscalerasPage() {
  return (
    <CategoryPage
      title="Escaleras"
      subtitle="Diseño · Fabricación · Instalación"
      description="Una escalera bien construida es al mismo tiempo estructura, camino y elemento de diseño. Fabricamos e instalamos escaleras en madera que se integran naturalmente al espacio — desde el cálculo de las huellas y contrahuellas hasta el acabado final del pasamanos. Trabajamos con maderas duras de larga duración y las combinamos con hierro o vidrio cuando el diseño lo requiere."
      heroImage="/images/escaleras/escalera-caracol-edificio-barandal-dorado.jpeg"
      images={images}
      features={features}
    />
  );
}
