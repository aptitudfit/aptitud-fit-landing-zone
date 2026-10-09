import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import photo1 from "@/assets/trekking-1.jpg.asset.json";
import photo2 from "@/assets/trekking-2.jpg.asset.json";
import photo3 from "@/assets/trekking-3.jpg.asset.json";
import photo4 from "@/assets/trekking-4.jpg.asset.json";

const PHOTOS = [
  { src: photo1.url, alt: "Equipo de empresa recorriendo un sendero entre pinos" },
  { src: photo2.url, alt: "Guía de Aptitud Fit acompañando al equipo durante el trekking" },
  { src: photo3.url, alt: "Equipo celebrando una experiencia de trekking junto al río" },
  { src: photo4.url, alt: "Participantes compartiendo un descanso durante el trekking" },
];

export function TrekkingGallery() {
  const [index, setIndex] = useState(0);
  const photo = PHOTOS[index] ?? PHOTOS[0];
  return (
    <div aria-label="Experiencias de trekking con empresas" aria-roledescription="carrusel">
      <div className="relative h-44 overflow-hidden bg-secondary sm:h-52">
        <img src={photo.src} alt={photo.alt} loading="lazy" width={1200} height={800} className="h-full w-full object-cover object-center" />
        <Button variant="secondary" size="icon" aria-label="Foto anterior de trekking" title="Foto anterior" className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 text-foreground" onClick={() => setIndex((index + PHOTOS.length - 1) % PHOTOS.length)}><ChevronLeft /></Button>
        <Button variant="secondary" size="icon" aria-label="Foto siguiente de trekking" title="Foto siguiente" className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 text-foreground" onClick={() => setIndex((index + 1) % PHOTOS.length)}><ChevronRight /></Button>
        <span className="absolute bottom-2 right-2 rounded bg-background/80 px-2 py-1 text-xs text-foreground" aria-live="polite">{index + 1} / {PHOTOS.length}</span>
      </div>
      <div className="grid grid-cols-4 gap-1 bg-card p-2">
        {PHOTOS.map((item, i) => (
          <Button key={item.src} variant="ghost" aria-label={`Ver foto ${i + 1} de trekking`} aria-pressed={index === i} title={`Foto ${i + 1}`} onClick={() => setIndex(i)} className={`h-12 overflow-hidden rounded p-0 ring-inset ${index === i ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"}`}>
            <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </Button>
        ))}
      </div>
    </div>
  );
}