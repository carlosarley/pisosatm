"use client";

import { useState, useRef } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

interface Video {
  src: string;
  title: string;
  description: string;
}

function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const ref = useRef<HTMLVideoElement>(null);

  const toggle = () => {
    if (!ref.current) return;
    if (playing) {
      ref.current.pause();
      setPlaying(false);
    } else {
      ref.current.play();
      setPlaying(true);
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-xl bg-[#1C1209] shadow-md hover:shadow-xl transition-shadow">
      <div className="relative aspect-video">
        <video
          ref={ref}
          src={video.src}
          className="w-full h-full object-cover"
          loop
          muted={muted}
          playsInline
          onEnded={() => setPlaying(false)}
        />

        {/* Overlay */}
        {!playing && (
          <div className="absolute inset-0 bg-[#1C1209]/50 flex items-center justify-center">
            <button
              onClick={toggle}
              aria-label="Reproducir video"
              className="w-16 h-16 rounded-full bg-[#B5651D] flex items-center justify-center shadow-xl hover:bg-[#9A5418] hover:scale-110 transition-all duration-200"
            >
              <Play size={24} fill="white" className="text-white ml-1" />
            </button>
          </div>
        )}

        {/* Controls when playing */}
        {playing && (
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={toggle}
              aria-label="Pausar video"
              className="w-9 h-9 rounded-full bg-[#1C1209]/80 flex items-center justify-center text-white hover:bg-[#B5651D] transition-colors"
            >
              <span className="flex gap-0.5">
                <span className="w-1 h-3.5 bg-white rounded-full" />
                <span className="w-1 h-3.5 bg-white rounded-full" />
              </span>
            </button>
            <button
              onClick={() => {
                setMuted(!muted);
                if (ref.current) ref.current.muted = !muted;
              }}
              aria-label={muted ? "Activar sonido" : "Silenciar"}
              className="w-9 h-9 rounded-full bg-[#1C1209]/80 flex items-center justify-center text-white hover:bg-[#B5651D] transition-colors"
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-white text-sm mb-1">{video.title}</h3>
        <p className="text-[#A08060] text-xs leading-relaxed">{video.description}</p>
      </div>
    </div>
  );
}

const videos: Video[] = [
  {
    src: "/videos/video-pisos-atm-trabajo-1.mp4",
    title: "Instalación de piso de madera",
    description: "Proceso de instalación de piso de madera sólida — preparación, colocación y acabado final.",
  },
  {
    src: "/videos/video-pisos-atm-trabajo-2.mp4",
    title: "Trabajo en obra",
    description: "Nuestro equipo en acción. Vea la precisión y el cuidado detrás de cada proyecto.",
  },
  {
    src: "/videos/video-pisos-atm-trabajo-3.mp4",
    title: "Restauración y acabados",
    description: "Resultados que hablan solos. Arte y tecnología en madera desde 1993.",
  },
];

export default function VideoGallery() {
  return (
    <section className="py-24 bg-[#2C1A0E] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/textura-madera-fondo.webp')] bg-cover" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-px bg-[#D4943A]" />
            <span className="text-[#D4943A] text-xs font-bold uppercase tracking-[0.15em]">En acción</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Mira cómo trabajamos
          </h2>
          <p className="text-[#A08060] mt-3 text-sm max-w-lg leading-relaxed">
            Cada video muestra lo que las fotos no siempre capturan: el proceso, la técnica y el cuidado con que tratamos cada proyecto.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((v) => (
            <VideoCard key={v.src} video={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
