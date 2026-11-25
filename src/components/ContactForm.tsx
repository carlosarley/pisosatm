"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = {
      nombre: (form.elements.namedItem("nombre") as HTMLInputElement).value,
      correo: (form.elements.namedItem("correo") as HTMLInputElement).value,
      telefono: (form.elements.namedItem("telefono") as HTMLInputElement).value,
      servicio: (form.elements.namedItem("servicio") as HTMLSelectElement).value,
      mensaje: (form.elements.namedItem("mensaje") as HTMLTextAreaElement).value,
      website: (form.elements.namedItem("website") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: invisible para personas, los bots lo llenan */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="website">No llenar este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-[#2C1A0E] mb-1">
          Nombre *
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          placeholder="Tu nombre completo"
          className="w-full border border-[#E8D9C4] rounded px-4 py-3 text-[#2C1A0E] bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D] placeholder:text-[#A08060]"
        />
      </div>

      <div>
        <label htmlFor="correo" className="block text-sm font-medium text-[#2C1A0E] mb-1">
          Correo electrónico *
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          required
          placeholder="tu@correo.com"
          className="w-full border border-[#E8D9C4] rounded px-4 py-3 text-[#2C1A0E] bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D] placeholder:text-[#A08060]"
        />
      </div>

      <div>
        <label htmlFor="telefono" className="block text-sm font-medium text-[#2C1A0E] mb-1">
          Teléfono / WhatsApp
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          placeholder="+57 300 000 0000"
          className="w-full border border-[#E8D9C4] rounded px-4 py-3 text-[#2C1A0E] bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D] placeholder:text-[#A08060]"
        />
      </div>

      <div>
        <label htmlFor="servicio" className="block text-sm font-medium text-[#2C1A0E] mb-1">
          Servicio de interés
        </label>
        <select
          id="servicio"
          name="servicio"
          className="w-full border border-[#E8D9C4] rounded px-4 py-3 text-[#2C1A0E] bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D]"
        >
          <option value="">Selecciona un servicio</option>
          <option value="Pisos de madera">Pisos de madera</option>
          <option value="Escaleras">Escaleras</option>
          <option value="Deck">Deck</option>
          <option value="Cubiertas">Cubiertas</option>
          <option value="Guardaescobas">Guardaescobas</option>
          <option value="Carpintería">Carpintería</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      <div>
        <label htmlFor="mensaje" className="block text-sm font-medium text-[#2C1A0E] mb-1">
          Mensaje *
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          placeholder="Cuéntanos sobre tu proyecto: tipo de espacio, metros cuadrados aproximados, ciudad..."
          className="w-full border border-[#E8D9C4] rounded px-4 py-3 text-[#2C1A0E] bg-white focus:outline-none focus:ring-2 focus:ring-[#B5651D] resize-none placeholder:text-[#A08060]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#B5651D] text-white py-3 rounded font-semibold hover:bg-[#9A5418] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Enviando..." : "Enviar mensaje"}
      </button>

      {status === "success" && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded px-4 py-3">
          Mensaje enviado. Te contactamos pronto.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-4 py-3">
          Error al enviar. Escríbenos directamente a servicioalcliente@pisosatm.com
        </p>
      )}
    </form>
  );
}
