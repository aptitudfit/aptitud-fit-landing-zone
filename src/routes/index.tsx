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
  Check,
  ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoAsset from "@/assets/aptitud-fit-logo-wide.png.asset.json";
import footerLogoAsset from "@/assets/aptitud-fit-logo.png.asset.json";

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
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Aptitud Fit — Siempre en movimiento"
              width={2323}
              height={435}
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
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:inline-block"
            >
              Agendar demostración
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/10"
            >
              Escribinos
            </a>
          </div>
        </div>
      </header>

      {/* BARRA DE CONFIANZA */}
      <div className="border-b border-border/60 bg-secondary/20 py-6">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm text-foreground/70">
            Equipos de trabajo más sanos, con menos ausentismo y mejor clima laboral.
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
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="blink-cta inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar sesión
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
              >
                Ver programas <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-foreground/50">Respuesta directa por WhatsApp</p>
          </div>

          {/* VIDEO */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-secondary">
            <img
              src={heroImg}
              alt="Equipo corporativo haciendo una pausa activa en la oficina"
              width={1024}
              height={1024}
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 grid place-items-center bg-background/40">
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current"><path d="M8 5v14l11-7z" /></svg>
                </div>
                <p className="mt-3 text-xs uppercase tracking-widest text-foreground/70">
                  Video de presentación
                </p>
              </div>
            </div>
          </div>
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
              Programas modulares que se adaptan a la jornada, el espacio y los objetivos de cada
              empresa.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Agendar demostración
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                icon: Activity,
                title: "Pausas activas",
                items: [
                  "Rutinas breves durante la jornada laboral",
                  "Menos tensión muscular y mejor postura",
                  "Presencial o virtual para equipos remotos",
                ],
              },
              {
                icon: Mic,
                title: "Charlas de bienestar",
                items: [
                  "Salud física, mental y manejo del estrés",
                  "Hábitos, nutrición y descanso",
                  "Contenidos adaptados a tu empresa",
                ],
              },
              {
                icon: Mountain,
                title: "Actividades outdoor",
                items: [
                  "Trekking y salidas grupales",
                  "Experiencias en la naturaleza",
                  "Integración real entre áreas",
                ],
              },
              {
                icon: Users,
                title: "Programas a medida",
                items: [
                  "Diagnóstico inicial del equipo",
                  "Cronograma anual de actividades",
                  "Seguimiento y reportes de participación",
                ],
              },
            ].map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-card p-7">
                <div className="flex items-center gap-3">
                  <s.icon className="h-5 w-5 text-primary" />
                  <h3 className="text-xl">{s.title}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 text-sm text-foreground/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  Más información <ArrowRight className="h-4 w-4" />
                </a>
              </div>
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
            <p className="text-foreground/70">Mensajes reales que nos enviaron por WhatsApp.</p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[9/16] max-h-[520px] overflow-hidden rounded-xl border border-dashed border-border bg-card p-4"
              >
                <div className="flex h-full flex-col items-center justify-center rounded-lg bg-secondary/40 text-center">
                  <MessageCircle className="h-8 w-8 text-primary" />
                  <p className="mt-4 text-sm text-foreground/70">Captura de WhatsApp</p>
                  <p className="mt-1 text-xs text-foreground/40">Espacio #{i + 1}</p>
                </div>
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
          <div className="mt-8 overflow-hidden">
            <div className="marquee flex w-max gap-16">
              {[...Array(2)].flatMap((_, r) =>
                Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`${r}-${i}`}
                    className="grid h-16 w-36 shrink-0 place-items-center rounded-lg border border-dashed border-border bg-card/60"
                  >
                    <span className="text-xs uppercase tracking-widest text-foreground/45">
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
      <section id="como-funciona" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Cómo funciona</span>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Empezar es muy simple.</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { icon: MessageCircle, title: "Contactanos", desc: "Escribinos por WhatsApp y contanos sobre tu equipo." },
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

      {/* CTA FINAL */}
      <section className="surface-glow border-t border-border/60 py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <h2 className="text-4xl leading-tight md:text-5xl">
            Llevá el bienestar a tu empresa.
          </h2>
          <p className="mt-4 max-w-xl text-foreground/70">
            Coordinamos una primera sesión de diagnóstico sin costo para tu equipo.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="blink-cta mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            Agendar sesión
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <img
            src={footerLogoAsset.url}
            alt="Aptitud Fit — Siempre en movimiento"
            width={790}
            height={597}
            loading="lazy"
            className="h-11 w-auto sm:h-12"
          />
          <p className="text-xs text-foreground/60">
            © {new Date().getFullYear()} Aptitud Fit — Bienestar corporativo.
          </p>
        </div>
      </footer>
    </div>
  );
}
