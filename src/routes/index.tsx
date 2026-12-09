import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  Mic,
  Mountain,
  TrendingDown,
  Users,
  Heart,
  Zap,
  MessageCircle,
  ClipboardList,
  CalendarCheck,
  Rocket,
  Check,
  ArrowRight,
  Quote,
  Send,
} from "lucide-react";
import { TrekkingGallery } from "@/components/trekking-gallery";
import { ServiceGallery } from "@/components/service-gallery";
import { Button } from "@/components/ui/button";

const stagePhoto = "/assets/services/pausas-escenario.jpg";
const teamGroupPhoto = "/assets/services/team-building-grupo.jpg";
const teamSillaPhoto = "/assets/services/team-building-silla.jpg";
const charlasNutricion = "/assets/services/charlas-nutricion.jpg";
const charlasProyector = "/assets/services/charlas-proyector.jpg";
const charlasCardio = "/assets/services/charlas-cardio.jpg";
const logoHorizontal = "/assets/aptitud-fit-logo-horizontal.png";
const client2 = "/assets/clients/client-2.png";
const client3 = "/assets/clients/client-3.png";
const client4 = "/assets/clients/client-4.png";
const client5 = "/assets/clients/client-5.png";
const client6 = "/assets/clients/client-6.png";
const client7 = "/assets/clients/client-7.png";
const client8 = "/assets/clients/client-8.png";
const client9 = "/assets/clients/client-9.png";
const client10 = "/assets/clients/client-10.png";
const systelWordmark = "/assets/clients/systel-wordmark.png";
const santex = "/assets/clients/santex.png";
const morConsulting = "/assets/clients/mor-consulting.png";
const trekMate = "/assets/trekking-4.jpg";
const coverGroup = "/assets/covers/pausa-grupal.jpg";
const coverOffice = "/assets/covers/pausa-oficina.jpg";
const coverRiver = "/assets/covers/equipo-rio.jpg";
const coverForest = "/assets/covers/equipo-sendero.jpg";
const coverTalk = "/assets/covers/charla-equipo.jpg";

const CLIENT_LOGOS = [
  { src: systelWordmark, name: "Systel", cls: "h-7 md:h-8" },
  { src: client2, name: "Rapiboy", cls: "h-16 md:h-20" },
  { src: client3, name: "MB Consultor de Líderes y Negocios", cls: "h-12 md:h-14" },
  { src: client4, name: "Cliente corporativo", cls: "h-12 md:h-14" },
  { src: client5, name: "Getzwork", cls: "h-7 md:h-8" },
  { src: client6, name: "Ayassa Fombella", cls: "h-14 md:h-16" },
  { src: client7, name: "Grupo Contemas", cls: "h-10 md:h-11" },
  { src: client8, name: "Nobis Medical", cls: "h-8 md:h-9" },
  { src: client9, name: "Proaco", cls: "h-9 md:h-10" },
  { src: client10, name: "Universidad Siglo 21", cls: "h-11 md:h-12" },
  { src: santex, name: "Santex", cls: "h-7 md:h-8" },
  { src: morConsulting, name: "Mor Consulting Group", cls: "h-16 md:h-20" },
];

const SITE_URL = "https://aptitudfit.com.ar/";
const SEO_TITLE =
  "Aptitud Fit | Bienestar Corporativo, Pausas Activas y Trekking en Córdoba";
const SEO_DESCRIPTION =
  "Programas de bienestar corporativo en Córdoba: pausas activas laborales, charlas de salud y nutrición, trekking y team building para empresas. Solicitá tu diagnóstico sin costo.";
const OG_TITLE = "Aptitud Fit — Bienestar Corporativo y Pausas Activas en Córdoba";
const OG_DESCRIPTION =
  "Equipos más sanos, empresas más productivas. Programas modulares de pausas activas, charlas de bienestar y salidas outdoor.";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { name: "keywords", content: "bienestar corporativo Córdoba, pausas activas empresas, pausas activas laborales, trekking corporativo Córdoba, team building empresas Córdoba, charlas de salud laboral, Aptitud Fit" },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Aptitud Fit" },
      { name: "google-site-verification", content: "2hLQaGiicglbN4gPHZM4EdwB-zVYp1nExESDBZLwON4" },
      { property: "og:title", content: OG_TITLE },
      { property: "og:description", content: OG_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Aptitud Fit" },
      { property: "og:locale", content: "es_AR" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: "https://aptitudfit.com.ar/assets/covers/equipo-sendero.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: OG_TITLE },
      { name: "twitter:description", content: OG_DESCRIPTION },
      { name: "twitter:image", content: "https://aptitudfit.com.ar/assets/covers/equipo-sendero.jpg" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
          name: "Aptitud Fit",
          description:
            "Programas de bienestar corporativo para empresas: pausas activas laborales, charlas de salud y nutrición, trekking corporativo y team building.",
          url: "https://aptitudfit.com.ar",
          telephone: "+5493512585654",
          image: "https://aptitudfit.com.ar/assets/aptitud-fit-logo-horizontal.png",
          address: { "@type": "PostalAddress", addressLocality: "Córdoba", addressRegion: "Córdoba", addressCountry: "AR" },
          areaServed: { "@type": "City", name: "Córdoba, Argentina" },
          serviceType: ["Pausas activas laborales", "Charlas de salud y nutrición", "Trekking corporativo", "Team building"],
        }),
      },
    ],
  }),
});

const WHATSAPP = "https://wa.me/5493512585654";
const WHATSAPP_CHAT =
  "https://wa.me/5493512585654?text=Hola%2C%20estuve%20viendo%20la%20web%20de%20Aptitud%20Fit%20y%20me%20gustar%C3%ADa%20consultar%20por%20un%20programa%20de%20bienestar%20para%20mi%20empresa.";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const HERO_SLIDES = [
  { src: coverGroup, alt: "Equipo participando en una pausa activa grupal con Aptitud Fit" },
  { src: coverOffice, alt: "Pausa activa en los puestos de trabajo de una empresa" },
  { src: coverRiver, alt: "Equipo celebrando junto al río durante una salida corporativa" },
  { src: coverForest, alt: "Equipo recorriendo un sendero entre pinos" },
  { src: coverTalk, alt: "Profesional de Aptitud Fit dando una charla de bienestar" },
];

const SERVICES = [
  {
    icon: Activity,
    title: "Pausas activas",
    photos: [{ src: stagePhoto, alt: "Pausa activa de Aptitud Fit en el escenario de Universidad Siglo 21" }, HERO_SLIDES[0], HERO_SLIDES[1]],
    description:
      "Sesiones cortas de 10 a 15 minutos dentro de la jornada laboral, guiadas por profesores de educación física. Trabajamos movilidad, elongación y respiración en el mismo puesto de trabajo, sin necesidad de cambiarse de ropa ni de espacio.",
    items: [
      "Rutinas breves durante la jornada laboral",
      "Menos tensión muscular y mejor postura",
      "Presencial o virtual para equipos remotos",
    ],
  },
  {
    icon: Mic,
    title: "Charlas de bienestar",
    photos: [
      { src: charlasNutricion, alt: "Charla de nutrición de Aptitud Fit con ejemplos de platos saludables proyectados" },
      { src: charlasProyector, alt: "Equipo posando junto a la proyección del programa integral de Aptitud Fit", position: "object-[50%_35%]" },
      { src: charlasCardio, alt: "Charla de bienestar de Aptitud Fit sobre efectos cardiovasculares", position: "object-[50%_35%]" },
    ],
    description:
      "Encuentros dinámicos de 45 a 60 minutos donde abordamos salud física, mental y hábitos cotidianos con un lenguaje simple y aplicable. Cada charla se arma sobre el diagnóstico previo del equipo y termina con acciones concretas.",
    items: [
      "Salud física, mental y manejo del estrés",
      "Hábitos, nutrición y descanso",
      "Contenidos adaptados a tu empresa",
    ],
  },
  {
    icon: Mountain,
    title: "Trekking",
    photos: [],
    description:
      "Salidas de trekking y experiencias en la naturaleza pensadas para todos los niveles físicos. Coordinamos logística, guías y seguridad para que el equipo sólo tenga que disfrutar y conectar fuera de la oficina.",
    items: [
      "Trekking y salidas grupales",
      "Experiencias en la naturaleza",
      "Integración real entre áreas",
    ],
  },
  {
    icon: Users,
    title: "Team building",
    photos: [
      { src: teamSillaPhoto, alt: "Equipo de Aptitud Fit avanzando por un sendero con una silla de ruedas todo terreno", position: "object-[50%_35%]" },
      { src: teamGroupPhoto, alt: "Grupo de Aptitud Fit con su bandera en una actividad inclusiva de team building" },
      { src: trekMate, alt: "Participantes compartiendo un mate durante una jornada de team building" },
    ],
    description:
      "Juegos y desafíos grupales diseñados para romper barreras entre áreas y fortalecer la comunicación. Cada dinámica se cierra con una reflexión guiada para llevar el aprendizaje al día a día laboral.",
    items: [
      "Dinámicas grupales por objetivos",
      "Mejora de la comunicación entre áreas",
      "Cierre con devolución y seguimiento",
    ],
  },
];

const TESTIMONIALS = [
  { name: "Una experiencia completa, diferente y relajada", quote: "Destaco que el servicio fue con todo incluido, desde el traslado hasta la comida y bebida, permitiendo una experiencia completa. Es una acción diferente y relajada que permite conocernos con nuestros compañeros en otro ámbito y eso suma al equipo.", role: "Colaborador", company: "Grupo Proaco" },
  { name: "Superó las expectativas, sin dudas lo recomendamos", quote: "La jornada superó las expectativas: muy buena la atención de los guías, la calidad de la comida, regalitos, y sobre todo la buena onda lograda entre todos. Sin dudas lo vamos a recomendar.", role: "Colaborador", company: "Rapiboy" },
  { name: "Inclusivo, adaptado y para compartir con la familia", quote: "Una actividad diferente a lo que tradicionalmente se organiza. Permite que interactuemos no solo con nuestros compañeros, sino también con sus familias, además de permitirnos conocer un lugar hermoso tan cerca de casa.", role: "Colaborador", company: "Contemas" },
  { name: "Un logro: se sumó el 100% del equipo", quote: "Excelente experiencia. Se adaptaron a nuestras preferencias de lugar, día, horario y complejidad. Cumplieron de diez con las restricciones alimentarias y consiguieron la silla/bici adaptada. Las dinámicas estuvieron buenísimas y toda la gente se sumó; nunca pasa que todos se sumen, así que fue un verdadero logro.", role: "Equipo de RRHH", company: "Santex" },
  { name: "Para movernos, despejarnos y recargar energía", quote: "Estoy muy contento con las dinámicas y ejercicios de las pausas activas. Me parecen una iniciativa excelente para movernos, despejarnos y recargar energía durante la jornada. Son actividades entretenidas, fáciles de seguir y realmente se sienten los beneficios físicos y mentales.", role: "Colaborador", company: "Universidad Siglo 21" },
  { name: "Espacios necesarios y un gran clima de grupo", quote: "Son espacios muy necesarios para hacernos conscientes de la atención al cuerpo durante la jornada laboral. Destaco la diversidad de actividades y el buen clima que crea Cristian en cada grupo.", role: "Colaborador", company: "Systel" },
  { name: "Muy útil, práctico y con excelente ambiente", quote: "El taller me pareció muy útil y aplicable a mi trabajo. Estuvo bien organizado y los profesionales a cargo demostraron mucho profesionalismo. Fomentaron la participación durante toda la actividad, generando un ambiente muy cómodo.", role: "Colaborador · Taller de Actividad Física", company: "Grupo Proaco" },
  { name: "Herramientas reales para mejorar la alimentación diaria", quote: "Me gustó mucho porque pude identificar mis buenos y malos hábitos. En base a los ejemplos prácticos que nos dio Juli, pude mejorar mi alimentación cotidiana.", role: "Colaborador · Taller de Nutrición", company: "Contemas" },
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary md:aspect-[5/4]">
      {HERO_SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          width={1600}
          height={1000}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-background/70 to-transparent p-4">
        {HERO_SLIDES.map((s, i) => (
          <Button
            variant="ghost"
            key={s.src}
            type="button"
            aria-label={`Ver imagen ${i + 1}`}
            aria-pressed={i === index}
            title={`Ver imagen ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 min-h-0 rounded-full p-0 transition-all ${
              i === index ? "w-8 bg-primary hover:bg-primary" : "w-3 bg-foreground/40 hover:bg-foreground/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: (typeof SERVICES)[number] }) {
  const [open, setOpen] = useState(false);
  const Icon = service.icon;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      {service.title === "Trekking" ? <TrekkingGallery /> : <ServiceGallery photos={service.photos} name={service.title} />}
      <div className="p-7">
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-primary" />
          <h3 className="text-xl">{service.title}</h3>
        </div>
        <ul className="mt-5 space-y-3">
          {service.items.map((it) => (
            <li key={it} className="flex gap-3 text-sm text-foreground/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {it}
            </li>
          ))}
        </ul>
        {open && (
          <p className="mt-5 border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-foreground/70">
            {service.description}
          </p>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {open ? "Ver menos" : "Más información"}
          <ArrowRight className={`h-4 w-4 transition-transform ${open ? "rotate-90" : ""}`} />
        </button>
      </div>
    </div>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ nombre: "", email: "", empresa: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Aptitud Fit! Soy ${form.nombre} de ${form.empresa}. Email: ${form.email}. ${form.mensaje}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const inputClass =
    "w-full rounded-full border border-border bg-card px-6 py-4 text-sm text-foreground placeholder:text-foreground/45 outline-none transition focus:border-primary";

  return (
    <section id="contacto" className="surface-glow border-t border-border/60 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Contactanos</span>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
            Conocé cómo <span className="font-medium text-primary">Aptitud Fit</span> se integra a tu
            equipo.
          </h2>
          <p className="mt-5 max-w-md text-foreground/70">
            Dejanos tus datos y coordinamos una primera sesión de diagnóstico sin costo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            placeholder="Nombre"
            aria-label="Nombre"
            className={inputClass}
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            aria-label="Email"
            className={inputClass}
          />
          <input
            value={form.empresa}
            onChange={(e) => setForm({ ...form, empresa: e.target.value })}
            placeholder="Empresa u organización"
            aria-label="Empresa"
            className={inputClass}
          />
          <textarea
            rows={4}
            value={form.mensaje}
            onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            placeholder="Contanos brevemente qué necesitás (opcional)"
            aria-label="Mensaje"
            className="w-full rounded-3xl border border-border bg-card px-6 py-4 text-sm text-foreground placeholder:text-foreground/45 outline-none transition focus:border-primary"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              <Send className="h-4 w-4" />
              Contactarnos
            </button>
          </div>
          <p className="text-right text-xs text-foreground/55">
            ¿Preferís escribirnos directo?{" "}
            <a
              href={WHATSAPP_CHAT}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Iniciá chat por WhatsApp
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={logoHorizontal}
              alt="Aptitud Fit — Siempre en movimiento"
              width={1955}
              height={560}
              className="h-9 w-auto sm:h-11"
            />
          </a>
          <nav className="hidden gap-8 text-sm text-foreground/75 md:flex">
            <a href="#servicios" className="transition hover:text-primary">Servicios</a>
            <a href="#beneficios" className="transition hover:text-primary">Beneficios</a>
            <a href="#testimonios" className="transition hover:text-primary">Casos</a>
            <a href="#como-funciona" className="transition hover:text-primary">Cómo funciona</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Contactarnos
            </a>
          </div>
        </div>
        <nav aria-label="Secciones" className="flex justify-between gap-2 border-t border-border/60 px-6 py-2 text-xs text-foreground/75 md:hidden">
          <a href="#servicios" className="py-1 transition hover:text-primary">Servicios</a>
          <a href="#beneficios" className="py-1 transition hover:text-primary">Beneficios</a>
          <a href="#testimonios" className="py-1 transition hover:text-primary">Casos</a>
          <a href="#como-funciona" className="py-1 transition hover:text-primary">Cómo funciona</a>
        </nav>
      </header>

      {/* BARRA DE CONFIANZA */}
      <div className="border-b border-border/60 bg-secondary/20 py-6">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm text-foreground/70">
            Equipos de trabajo más sanos.
          </p>
        </div>
      </div>

      {/* HERO */}
      <section id="top" className="surface-glow relative overflow-hidden border-b border-border/60">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-primary">
              <Activity className="h-3.5 w-3.5" /> Bienestar corporativo
            </span>
            <h1 className="mt-6 text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Equipos más sanos,
              <br />
              empresas más <span className="text-primary">productivas</span>.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/70">
              En Aptitud Fit diseñamos programas de pausas activas, charlas de bienestar y
              experiencias outdoor para transformar la salud y el clima de tu equipo de trabajo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contacto"
                className="blink-cta inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Contactarnos
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
              >
                Ver programas <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <a
              href={WHATSAPP_CHAT}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-xs text-foreground/50 transition hover:text-primary"
            >
              Respuesta directa por WhatsApp
            </a>
          </div>

          <HeroCarousel />
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="border-b border-border/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[minmax(0,380px)_1fr]">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Servicios</span>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Lo que hacemos
              <br />
              por tu equipo.
            </h2>
            <p className="mt-5 text-foreground/70">
              Programas que se adaptan a la jornada, el espacio y los objetivos de cada
              empresa.
            </p>
            <a
              href="#contacto"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Contactarnos
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="surface-glow border-b border-border/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Beneficios</span>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
                Resultados concretos
                <br />
                para tu organización.
              </h2>
            </div>
            <p className="text-foreground/70">
              Invertir en bienestar deja de ser un gasto: se traduce en menos licencias, mejor clima
              y equipos que rinden mejor durante toda la jornada.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: TrendingDown, title: "Reducción del ausentismo", desc: "Menos licencias y menos días perdidos por dolores musculares y estrés." },
              { icon: Heart, title: "Mejor clima laboral", desc: "Un equipo que se mueve junto se conecta y colabora mejor." },
              { icon: Zap, title: "Mayor productividad", desc: "Cuerpos activos, mentes despiertas: rinden más durante toda la jornada." },
              { icon: Users, title: "Compromiso del equipo", desc: "Tus colaboradores sienten que la empresa invierte en ellos." },
              { icon: Activity, title: "Salud física real", desc: "Prevenimos lesiones y patologías comunes del trabajo de oficina." },
              { icon: Check, title: "Marca empleadora fuerte", desc: "Sumás un beneficio concreto que diferencia a tu empresa." },
            ].map((b) => (
              <div key={b.title} className="bg-card p-8">
                <b.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-5 text-lg">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTES */}
      <section className="border-b border-border/60 bg-secondary/20 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-sm text-foreground/70">
            Empresas que ya confiaron en nosotros
          </p>
          <div
            className="mt-10 overflow-hidden"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="marquee flex w-max items-center will-change-transform [transform:translate3d(0,0,0)]">
              {[...Array(2)].flatMap((_, r) =>
                CLIENT_LOGOS.map((c) => (
                  <div
                    key={`${r}-${c.name}`}
                    className="flex h-28 shrink-0 items-center justify-center px-8 md:h-32 md:px-12"
                    aria-hidden={r === 1 ? true : undefined}
                  >
                    <img src={c.src} alt={r === 0 ? c.name : ""} loading="eager" decoding="async" className={`w-auto max-w-64 shrink-0 object-contain md:max-w-80 ${c.cls}`} />
                  </div>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="border-b border-border/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Casos</span>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
                Lo que dicen
                <br />
                nuestros clientes.
              </h2>
            </div>
            <p className="text-foreground/70">
              Experiencias de responsables de RRHH y líderes de equipo que ya trabajan con nosotros.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-7"
              >
                <Quote className="h-6 w-6 text-primary" />
                <p className="mt-5 text-lg text-foreground">{t.name}</p>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-xs text-foreground/60">{t.role}</p>
                  <p className="mt-1 text-sm font-medium text-primary">{t.company}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Cómo funciona</span>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Empezar es muy simple.</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { icon: MessageCircle, title: "Contactanos", desc: "Completá el formulario y contanos sobre tu equipo." },
              { icon: ClipboardList, title: "Diagnóstico", desc: "Analizamos las necesidades y objetivos de tu empresa." },
              { icon: CalendarCheck, title: "Plan a medida", desc: "Diseñamos un programa personalizado con días y horarios." },
              { icon: Rocket, title: "Puesta en marcha", desc: "Ejecutamos el programa y medimos resultados juntos." },
            ].map((s, i) => (
              <div key={s.title} className="rounded-xl border border-border bg-card p-7">
                <span className="text-xs font-medium text-primary">Paso {i + 1}</span>
                <s.icon className="mt-4 h-6 w-6 text-primary" />
                <h3 className="mt-4 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <ContactSection />

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <img
            src={logoHorizontal}
            alt="Aptitud Fit — Siempre en movimiento"
            width={1955}
            height={560}
            loading="lazy"
            className="h-10 w-auto sm:h-14"
          />
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Aptitud Fit — Bienestar corporativo.
          </p>
        </div>
      </footer>
      <a
        href={WHATSAPP_CHAT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablemos por WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[#1E7E34] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-[#25D366] md:h-auto md:w-auto md:px-5 md:py-3"
      >
        <WhatsAppIcon className="h-6 w-6 md:h-5 md:w-5" />
        <span className="hidden text-sm font-medium md:inline">Hablemos por WhatsApp</span>
      </a>
    </div>
  );
}
