import { ServiceGallery } from "@/components/service-gallery";

const photo1 = "/assets/trekking-1.jpg";
const photo2 = "/assets/trekking-2.jpg";
const photo3 = "/assets/trekking-3.jpg";

const PHOTOS = [
  { src: photo1, alt: "Equipo de empresa recorriendo un sendero entre pinos" },
  { src: photo2, alt: "Guía de Aptitud Fit acompañando al equipo durante el trekking" },
  { src: photo3, alt: "Equipo celebrando una experiencia de trekking junto al río" },
];

export function TrekkingGallery() {
  return <ServiceGallery photos={PHOTOS} name="trekking" />;
}