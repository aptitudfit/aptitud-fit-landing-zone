import { createFileRoute } from "@tanstack/react-router";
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
  Sparkles,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoAsset from "@/assets/aptitud-fit-logo.jpg.asset.json";

const SEO_TITLE =
  "APTITUD FIT — Bienestar Corporativo, Pausas Activas y Trekking para Empresas";
const SEO_DESCRIPTION =
  "Programas de pausas activas, charlas de bienestar y actividades outdoor para equipos. Reducí el ausentismo y mejorá el clima laboral con Aptitud Fit.";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { name: "keywords", content: "bienestar corporativo, pausas activas, charlas de bienestar, trekking empresas, salud laboral, RRHH, clima laboral, Aptitud Fit" },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Aptitud Fit" },
      { property: "og:title", content: SEO_TITLE },
      { property: "og:description", content: SEO_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Aptitud Fit" },
      { property: "og:locale", content: "es_AR" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO_TITLE },
      { name: "twitter:description", content: SEO_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Aptitud Fit",
          description: SEO_DESCRIPTION,
          url: "/",
          telephone: "+54 9 351 258-5654",
          areaServed: "AR",
          serviceType: [
            "Pausas activas",
            "Charlas de bienestar",
            "Actividades outdoor corporativas",
            "Trekking para empresas",
          ],
        }),
      },
    ],
  }),
});

const WHATSAPP = "https://wa.me/5493512585654";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" />
            </span>
            <span className="font-display text-xl tracking-wide">
              APTITUD <span className="text-primary">FIT</span>
            </span>
          </a>
          <nav className="hidden gap-8 text-sm text-foreground/80 md:flex">
            <a href="#servicios" className="hover:text-primary">Servicios</a>
            <a href="#beneficios" className="hover:text-primary">Beneficios</a>
            <a href="#testimonios" className="hover:text-primary">Testimonios</a>
            <a href="#como-funciona" className="hover:text-primary">Cómo funciona</a>
          </nav>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 md:inline-block"
          >
            Agendar
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(600px circle at 20% 10%, oklch(0.72 0.19 45 / 0.35), transparent 60%), radial-gradient(500px circle at 90% 40%, oklch(0.72 0.19 45 / 0.2), transparent 60%)`,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 md:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Bienestar Corporativo
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
              EQUIPOS MÁS <span className="text-primary">SANOS</span>,
              <br />
              EMPRESAS MÁS <span className="text-primary">PRODUCTIVAS</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/80">
              En <span className="text-primary font-semibold">Aptitud Fit</span> diseñamos programas de
              pausas activas, charlas de bienestar y experiencias outdoor para transformar la salud
              y el clima de tu equipo de trabajo.
            </p>
          </div>

          {/* VIDEO */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div
              className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-secondary shadow-2xl"
              style={{ boxShadow: "var(--shadow-orange)" }}
            >
              <img
                src={heroImg}
                alt="Equipo corporativo haciendo pausa activa"
                width={1024}
                height={1024}
                className="h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 grid place-items-center bg-background/40">
                <div className="text-center">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-white/90">
                    Video de presentación
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="blink-cta group inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 font-display text-2xl uppercase tracking-widest text-primary-foreground transition hover:opacity-95"
            >
              <MessageCircle className="h-6 w-6" />
              Agendar Sesión
            </a>
            <p className="mt-3 text-xs uppercase tracking-widest text-foreground/60">
              Respuesta directa por WhatsApp
            </p>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader eyebrow="Servicios" title="LO QUE HACEMOS POR TU EQUIPO" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Activity,
                title: "Pausas Activas",
                desc: "Rutinas breves de movimiento durante la jornada laboral para reducir tensión, mejorar la postura y recargar energía.",
              },
              {
                icon: Mic,
                title: "Charlas de Bienestar",
                desc: "Capacitaciones sobre salud física, mental, hábitos, nutrición y manejo del estrés adaptadas a tu empresa.",
              },
              {
                icon: Mountain,
                title: "Actividades Outdoor",
                desc: "Trekking, salidas grupales y experiencias en la naturaleza que fortalecen los vínculos del equipo.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition hover:border-primary/60"
              >
                <div className="mb-6 inline-grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl uppercase text-primary">{s.title}</h3>
                <p className="mt-3 text-foreground/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="border-t border-border bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader eyebrow="Beneficios" title="POR QUÉ LAS EMPRESAS NOS ELIGEN" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: TrendingDown, title: "Reducción del ausentismo", desc: "Menos licencias y menos días perdidos por dolores musculares y estrés." },
              { icon: Heart, title: "Mejora del clima laboral", desc: "Un equipo que se mueve junto se conecta y colabora mejor." },
              { icon: Zap, title: "Mayor productividad", desc: "Cuerpos activos, mentes despiertas: rinden más durante toda la jornada." },
              { icon: Users, title: "Compromiso del equipo", desc: "Tus colaboradores sienten que la empresa invierte en ellos." },
              { icon: Activity, title: "Salud física real", desc: "Prevenimos lesiones y patologías comunes del trabajo de oficina." },
              { icon: Sparkles, title: "Marca empleadora fuerte", desc: "Sumás un beneficio concreto que diferencia a tu empresa." },
            ].map((b) => (
              <div key={b.title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 inline-grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">
                  <b.icon className="h-5 w-5" />
                </div>
                <h4 className="font-display text-lg uppercase text-primary">{b.title}</h4>
                <p className="mt-1 text-sm text-foreground/80">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Testimonios"
            title="LO QUE DICEN NUESTROS CLIENTES"
            sub="Mensajes reales que nos enviaron por WhatsApp"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[9/16] max-h-[520px] overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card p-4"
              >
                <div className="flex h-full flex-col items-center justify-center rounded-xl bg-secondary/40 text-center">
                  <MessageCircle className="h-10 w-10 text-primary" />
                  <p className="mt-4 font-display text-sm uppercase tracking-widest text-foreground/70">
                    Captura de WhatsApp
                  </p>
                  <p className="mt-1 text-xs text-foreground/50">Espacio #{i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTES */}
      <section className="border-t border-border bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center font-display text-sm uppercase tracking-widest text-primary">
            Empresas que ya confiaron en nosotros
          </p>
          <div className="mt-8 overflow-hidden">
            <div className="marquee flex w-max gap-16">
              {[...Array(2)].flatMap((_, r) =>
                Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`${r}-${i}`}
                    className="grid h-20 w-40 shrink-0 place-items-center rounded-lg border border-dashed border-border bg-card/60"
                  >
                    <span className="font-display text-sm uppercase tracking-widest text-foreground/50">
                      Logo {i + 1}
                    </span>
                  </div>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader eyebrow="Cómo funciona" title="EMPEZAR ES MUY SIMPLE" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { icon: MessageCircle, title: "Contactanos", desc: "Escribinos por WhatsApp y contanos sobre tu equipo." },
              { icon: ClipboardList, title: "Diagnóstico", desc: "Analizamos las necesidades y objetivos de tu empresa." },
              { icon: CalendarCheck, title: "Plan a medida", desc: "Diseñamos un programa personalizado con días y horarios." },
              { icon: Rocket, title: "Puesta en marcha", desc: "Ejecutamos el programa y medimos resultados juntos." },
            ].map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-border bg-card p-6">
                <span className="absolute -top-4 left-6 rounded-md bg-primary px-3 py-1 font-display text-sm text-primary-foreground">
                  Paso {i + 1}
                </span>
                <s.icon className="mt-3 h-8 w-8 text-primary" />
                <h4 className="mt-4 font-display text-xl uppercase">{s.title}</h4>
                <p className="mt-2 text-sm text-foreground/80">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="blink-cta inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 font-display text-xl uppercase tracking-widest text-primary-foreground"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar Sesión
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <Activity className="h-4 w-4" />
            </span>
            <span className="font-display tracking-wide">
              APTITUD <span className="text-primary">FIT</span>
            </span>
          </div>
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Aptitud Fit — Bienestar corporativo.
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="font-display text-sm uppercase tracking-[0.3em] text-primary">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-3 text-foreground/70">{sub}</p>}
    </div>
  );
}
