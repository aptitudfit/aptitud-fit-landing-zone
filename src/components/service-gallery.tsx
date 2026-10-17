import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export type GalleryPhoto = { src: string; alt: string; position?: string };

export function ServiceGallery({ photos, name, thumbnails = false, position = "object-center" }: { photos: GalleryPhoto[]; name: string; thumbnails?: boolean; position?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || photos.length < 2) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const update = () => {
      if (timer) clearInterval(timer);
      if (!preference.matches) timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), 4500);
    };
    update();
    preference.addEventListener("change", update);
    return () => { if (timer) clearInterval(timer); preference.removeEventListener("change", update); };
  }, [paused, photos.length]);

  if (!photos.length) return null;
  return (
    <div aria-label={`Experiencias de ${name} con empresas`} aria-roledescription="carrusel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
      <div className="relative h-44 overflow-hidden bg-secondary sm:h-52">
        {photos.map((photo, i) => <img key={photo.src} src={photo.src} alt={photo.alt} aria-hidden={i !== index} loading="lazy" width={1200} height={800} className={`absolute inset-0 h-full w-full object-cover ${photo.position ?? "object-center"} transition-opacity duration-1000 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`} />)}
        <Button variant="secondary" size="icon" aria-label={`Foto anterior de ${name}`} title="Foto anterior" className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 text-foreground" onClick={() => setIndex((i) => (i + photos.length - 1) % photos.length)}><ChevronLeft /></Button>
        <Button variant="secondary" size="icon" aria-label={`Foto siguiente de ${name}`} title="Foto siguiente" className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 text-foreground" onClick={() => setIndex((i) => (i + 1) % photos.length)}><ChevronRight /></Button>
        <span className="absolute bottom-2 right-2 rounded bg-background/80 px-2 py-1 text-xs text-foreground">{index + 1} / {photos.length}</span>
      </div>
      {thumbnails && <div className="grid grid-cols-4 gap-1 bg-card p-2">
        {photos.map((photo, i) => <Button key={photo.src} variant="ghost" aria-label={`Ver foto ${i + 1} de ${name}`} aria-pressed={index === i} title={`Foto ${i + 1}`} onClick={() => setIndex(i)} className={`h-12 overflow-hidden rounded p-0 ring-inset ${index === i ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"}`}><img src={photo.src} alt="" loading="lazy" className="h-full w-full object-cover" /></Button>)}
      </div>}
    </div>
  );
}