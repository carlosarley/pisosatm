import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Deck de Madera — Pisos ATM",
  description:
    "Instalación de deck exterior en madera natural e IPE y WPC para terrazas, piscinas, jardines y áreas de descanso en Colombia.",
};

const images = [
  { src: "/images/deck/deck-piscina-moderno.jpeg", alt: "Deck moderno junto a piscina" },
  { src: "/images/deck/deck-piscina-cubierta-natural.jpeg", alt: "Deck con cubierta y piscina" },
  { src: "/images/deck/deck-piscina-con-sillas.jpeg", alt: "Deck con sillas de playa" },
  { src: "/images/deck/deck-jardin-exterior.jpeg", alt: "Deck en jardín exterior" },
  { src: "/images/deck/deck-madera-con-sillas.jpeg", alt: "Deck con mobiliario" },
  { src: "/images/deck/deck-madera-sendero-jardin.jpeg", alt: "Sendero deck en jardín" },
  { src: "/images/deck/deck-madera-exterior-clasico.jpeg", alt: "Deck exterior clásico" },
  { src: "/images/deck/deck-madera-exterior-bajo.jpeg", alt: "Deck bajo de madera" },
  { src: "/images/deck/deck-wpc-jacuzzi-jardin.jpeg", alt: "Deck WPC con jacuzzi" },
  { src: "/images/deck/deck-madera-natural-jacuzzi.jpeg", alt: "Deck madera natural con jacuzzi" },
  { src: "/images/deck/deck-madera-exterior-urbano.jpeg", alt: "Deck exterior urbano" },
  { src: "/images/deck/deck-madera-exterior-amplio.jpeg", alt: "Deck exterior amplio" },
];

const features = [
  "Deck en madera tropical: IPE, cedro, guayacán y otras maderas resistentes",
  "Deck en WPC (compuesto de madera-plástico) para mayor durabilidad",
  "Instalación alrededor de piscinas, jacuzzis y spas",
  "Senderos y caminos exteriores en madera",
  "Terrazas en propiedad horizontal y casas",
  "Tratamiento anti-hongos y selladores para exterior",
  "Diseño de niveles y escalones dentro del deck",
  "Mantenimiento y restauración de deck existente",
];

export default function DeckPage() {
  return (
    <CategoryPage
      title="Deck"
      subtitle="Madera Natural · WPC · Exterior"
      description="El deck transforma cualquier exterior en un espacio donde se quiere estar. Instalamos deck en madera tropical de alta durabilidad y en WPC, que requiere menos mantenimiento y aguanta mejor la humedad. Trabajamos alrededor de piscinas, en terrazas, jardines y azoteas. Cada proyecto considera el drenaje, la dilatación de la madera y los acabados adecuados para el clima local."
      heroImage="/images/deck/deck-piscina-moderno.jpeg"
      images={images}
      features={features}
    />
  );
}
