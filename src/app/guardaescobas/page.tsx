import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Guardaescobas — Pisos ATM",
  description:
    "Guardaescobas en madera para dar el acabado perfecto a pisos de madera, laminado y otros materiales. Instalación en toda Colombia.",
};

const images = [
  { src: "/images/guardaescobas/guardaescobas-corredor-madera.jpeg", alt: "Guardaescobas de madera instalado en corredor" },
  { src: "/images/guardaescobas/guardaescobas-sala-madera.jpeg", alt: "Guardaescobas de madera en sala de estar" },
  { src: "/images/guardaescobas/escalon-despues-instalacion-madera.jpeg", alt: "Guardaescobas instalado — resultado final con madera natural" },
  { src: "/images/guardaescobas/escalon-antes-instalacion-madera.jpeg", alt: "Escalón antes de la instalación de madera y guardaescobas" },
  { src: "/images/pisos/piso-madera-con-guardaescobas.jpeg", alt: "Piso de madera con guardaescobas instalado por Pisos ATM" },
  { src: "/images/pisos/piso-bano-madera-oscura.jpeg", alt: "Guardaescobas en baño con piso de madera oscura" },
];

const features = [
  "Guardaescobas en madera sólida: chanul, cedro, MDF y otros",
  "Instalación a medida según la altura y el diseño del espacio",
  "Acabados en barniz natural, teñido o lacado en cualquier color",
  "Guardaescobas recto, con bisel y con perfil decorativo",
  "Combinación con el mismo piso o madera contrastante",
  "Instalación en pisos de madera, laminado, porcelanato y vinílico",
  "Reparación y reemplazo de guardaescobas dañados",
  "Suministro del material si el cliente lo requiere",
];

export default function Guardaescobas() {
  return (
    <CategoryPage
      title="Guardaescobas"
      subtitle="Madera · MDF · Instalación"
      description="El guardaescobas es el remate que separa un trabajo bien hecho de uno que simplemente está terminado. Instalamos guardaescobas en madera que encajan perfectamente con el piso, cubren las imperfecciones del rodapié y añaden ese detalle de calidad que se nota sin que uno sepa exactamente por qué. Trabajamos con el mismo material del piso o con maderas contrastantes cuando el diseño lo pide."
      heroImage="/images/guardaescobas/guardaescobas-sala-madera.jpeg"
      images={images}
      features={features}
    />
  );
}
