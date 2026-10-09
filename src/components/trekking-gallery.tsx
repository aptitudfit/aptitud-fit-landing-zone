import { ServiceGallery } from "@/components/service-gallery";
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
  return <ServiceGallery photos={PHOTOS} name="trekking" thumbnails />;
}