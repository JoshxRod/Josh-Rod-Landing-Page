import { createFileRoute } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Github,
  Youtube,
  Music2,
  Swords,
  Cpu,
  Shield,
  Printer as Printer3d,
  Mic2,
  Sparkles,
  ExternalLink,
  Play,
  Clapperboard,
  Image as ImageIcon,
} from "lucide-react";
import heroImg from "@/assets/hero-cyber.jpg";
import patternImg from "@/assets/pattern-glyphs.jpg";
import galleryMartial from "@/assets/gallery-martial.jpg";
import galleryMusic from "@/assets/gallery-music.jpg";
import gallery3d from "@/assets/gallery-3d.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Josh Rod — Joshua Rodriguez | Portafolio" },
      { name: "description", content: "Portafolio cyberpunk maya-japonés de Josh Rod: artes marciales, música, actuación, impresión 3D, IT y ciberseguridad." },
      { property: "og:title", content: "Josh Rod — Portafolio" },
      { property: "og:description", content: "Marcial. Artista. Hacker. Maker. Todo en un solo lugar." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Index,
});

function KickIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M2.408 0h15.04c2.144 0 3.888 1.744 3.888 3.888V24H6.296c-2.144 0-3.888-1.744-3.888-3.888V0zm11.2 4.8h-6.4v6.4h6.4V4.8zm4.8 0h-3.2v6.4h3.2V4.8zM6.208 12.8h-1.6v6.4h1.6v-6.4zm4.8 0h-3.2v6.4h3.2v-6.4zm4.8 0h-3.2v6.4h3.2v-6.4zm4 0h-2.4v6.4h2.4v-6.4z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 15.65a6.33 6.33 0 0010.86 4.49V9.01a7.92 7.92 0 004.61 1.48V7.11a4.65 4.65 0 01-1-.1v-.32z" />
    </svg>
  );
}

type SocialLink = {
  name: string;
  handle: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  accent: string;
};

const socials: SocialLink[] = [
  {
    name: "Facebook · Personal",
    handle: "Vida marcial & actoral",
    url: "https://www.facebook.com/share/1E4dwWifWj/",
    icon: Facebook,
    desc: "Comparto mi vida marcial, actoral y todo lo que tenga que ver conmigo.",
    accent: "from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)]",
  },
  {
    name: "Facebook · Onikuhul 3D",
    handle: "Impresiones 3D",
    url: "https://www.facebook.com/share/1DtMANxfRH/",
    icon: Printer3d,
    desc: "Promociono mis impresiones 3D y atiendo contacto para ventas y pedidos.",
    accent: "from-[oklch(0.7_0.28_330)] to-[oklch(0.65_0.27_295)]",
  },
  {
    name: "Kick · joshxrod",
    handle: "Streaming en vivo",
    url: "https://kick.com/joshxrod",
    icon: KickIcon,
    desc: "En vivos, gameplays y comunidad en tiempo real.",
    accent: "from-[oklch(0.72_0.16_165)] to-[oklch(0.82_0.18_220)]",
  },
  {
    name: "Instagram · @jochaxrod",
    handle: "Arte, música y baile",
    url: "https://www.instagram.com/jochaxrod",
    icon: Instagram,
    desc: "Avances, creaciones y cuestiones artísticas: música, baile, actuación.",
    accent: "from-[oklch(0.7_0.28_330)] to-[oklch(0.65_0.27_295)]",
  },
  {
    name: "Instagram · @onikuhul3d",
    handle: "Negocio 3D",
    url: "https://www.instagram.com/onikuhul3d",
    icon: Printer3d,
    desc: "Catálogo visual de mis impresiones 3D y piezas a pedido.",
    accent: "from-[oklch(0.65_0.27_295)] to-[oklch(0.7_0.28_330)]",
  },
  {
    name: "LinkedIn",
    handle: "IT & Ciberseguridad",
    url: "https://www.linkedin.com/in/joshuarodriguezduarte/",
    icon: Linkedin,
    desc: "Mi desarrollo profesional en IT y ciberseguridad.",
    accent: "from-[oklch(0.82_0.18_220)] to-[oklch(0.65_0.27_295)]",
  },
  {
    name: "GitHub · JoshxRod",
    handle: "Proyectos & código",
    url: "https://github.com/JoshxRod",
    icon: Github,
    desc: "Portafolio de proyectos y diseños del área profesional de IT y ciberseguridad.",
    accent: "from-[oklch(0.7_0.22_280)] to-[oklch(0.82_0.18_220)]",
  },
  {
    name: "YouTube · @JoshxRod",
    handle: "Audiovisual",
    url: "https://www.youtube.com/@JoshxRod",
    icon: Youtube,
    desc: "Clips de stream, covers de guitarra y baile.",
    accent: "from-[oklch(0.7_0.28_330)] to-[oklch(0.82_0.18_220)]",
  },
  {
    name: "TikTok · @x_kurai_x",
    handle: "Clips cortos",
    url: "https://www.tiktok.com/@x_kurai_x",
    icon: TikTokIcon,
    desc: "Covers y edits cortos de mis acontecimientos creativos y marciales.",
    accent: "from-[oklch(0.65_0.27_295)] to-[oklch(0.72_0.16_165)]",
  },
];

const facets = [
  { icon: Swords, title: "Marcial", text: "Disciplina, técnica y filosofía del guerrero." },
  { icon: Mic2, title: "Actor", text: "Interpretación, voz y presencia escénica." },
  { icon: Music2, title: "Músico & Bailarín", text: "Covers de guitarra, baile y expresión." },
  { icon: Printer3d, title: "Maker 3D", text: "Diseño e impresión 3D bajo la marca Onikuhul." },
  { icon: Shield, title: "Ciberseguridad", text: "Defensa, análisis y mentalidad ofensiva." },
  { icon: Cpu, title: "IT & Dev", text: "Proyectos profesionales en GitHub." },
];

type GalleryItem = {
  type: "photo" | "video";
  image: string;
  title: string;
  category: string;
  url?: string;
};

const gallery: GalleryItem[] = [
  {
    type: "photo",
    image: galleryMartial,
    title: "Disciplina marcial",
    category: "Artes marciales",
  },
  {
    type: "video",
    image: galleryMusic,
    title: "Covers en vivo",
    category: "Música & streaming",
    url: "https://www.youtube.com/@JoshxRod",
  },
  {
    type: "photo",
    image: gallery3d,
    title: "Piezas Onikuhul 3D",
    category: "Impresión 3D",
  },
  {
    type: "video",
    image: galleryMartial,
    title: "Clips cortos marciales",
    category: "TikTok",
    url: "https://www.tiktok.com/@x_kurai_x",
  },
  {
    type: "photo",
    image: galleryMusic,
    title: "Sesión actoral",
    category: "Actuación",
  },
  {
    type: "video",
    image: gallery3d,
    title: "Gameplays & streams",
    category: "Kick",
    url: "https://kick.com/joshxrod",
  },
];

const videoHighlights = [
  {
    platform: "YouTube",
    icon: Youtube,
    title: "Covers de guitarra, baile y clips de stream",
    url: "https://www.youtube.com/@JoshxRod",
  },
  {
    platform: "TikTok",
    icon: TikTokIcon,
    title: "Edits cortos de creaciones y entrenamiento",
    url: "https://www.tiktok.com/@x_kurai_x",
  },
  {
    platform: "Kick",
    icon: KickIcon,
    title: "Streams en vivo y gameplays",
    url: "https://kick.com/joshxrod",
  },
];

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* scanline overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.06]" style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent 0, transparent 2px, oklch(0.82 0.18 220) 3px, transparent 4px)"
      }} />

      {/* NAV */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center clip-cyber bg-gradient-to-br from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)]">
            <span className="font-display text-lg font-black text-background">J</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-widest text-foreground">JOSH ROD</div>
            <div className="font-jp text-[10px] text-[oklch(0.82_0.18_220)]">ジョシュ・ロッド</div>
          </div>
        </a>
        <nav className="hidden gap-8 text-sm font-medium tracking-wider text-muted-foreground md:flex">
          <a href="#facetas" className="transition hover:text-[oklch(0.82_0.18_220)]">FACETAS</a>
          <a href="#galeria" className="transition hover:text-[oklch(0.82_0.18_220)]">GALERÍA</a>
          <a href="#portafolio" className="transition hover:text-[oklch(0.82_0.18_220)]">PORTAFOLIO</a>
          <a href="#conectar" className="transition hover:text-[oklch(0.82_0.18_220)]">CONECTAR</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-24 pt-10 lg:grid-cols-2 lg:items-center lg:pt-16">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[oklch(0.65_0.27_295/0.4)] bg-[oklch(0.65_0.27_295/0.08)] px-3 py-1 text-xs uppercase tracking-[0.3em] text-[oklch(0.82_0.18_220)]">
              <Sparkles className="h-3 w-3" /> Maya · Cyber · Samurai
            </div>
            <h1 className="font-display text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              <span className="block text-foreground">JOSHUA</span>
              <span className="block bg-gradient-to-r from-[oklch(0.82_0.18_220)] via-[oklch(0.65_0.27_295)] to-[oklch(0.7_0.28_330)] bg-clip-text text-transparent text-glow">
                RODRIGUEZ
              </span>
              <span className="mt-2 block font-jp text-2xl font-medium text-muted-foreground sm:text-3xl">
                — 戦士 · 芸術家 · 開発者 —
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Conocido como <span className="font-semibold text-[oklch(0.82_0.18_220)]">Josh Rod</span>.
              Artista marcial, actor, músico, maker de impresión 3D y profesional de
              IT & ciberseguridad. Un cruce entre la herencia maya, la disciplina japonesa
              y la estética cyberpunk.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#galeria" className="clip-cyber inline-flex items-center gap-2 bg-gradient-to-r from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)] px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-background transition hover:opacity-90" style={{ boxShadow: "var(--shadow-neon)" }}>
                Ver galería
              </a>
              <a href="#portafolio" className="clip-cyber inline-flex items-center gap-2 border border-[oklch(0.82_0.18_220/0.6)] bg-[oklch(0.82_0.18_220/0.05)] px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-[oklch(0.82_0.18_220)] transition hover:bg-[oklch(0.82_0.18_220/0.12)]">
                Redes sociales
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { k: "9+", v: "Plataformas" },
                { k: "2", v: "Negocios" },
                { k: "∞", v: "Disciplinas" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display text-3xl font-black text-[oklch(0.82_0.18_220)] text-glow-cyan">{s.k}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-[oklch(0.65_0.27_295/0.4)] to-[oklch(0.82_0.18_220/0.3)] blur-3xl" />
            <div className="relative clip-cyber neon-border overflow-hidden">
              <img
                src={heroImg}
                alt="Retrato cyberpunk maya-japonés de Josh Rod"
                width={1536}
                height={1024}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-display text-xs uppercase tracking-[0.3em] text-[oklch(0.82_0.18_220)]">
                <span className="animate-flicker">// SYS.ONLINE</span>
                <span className="font-jp text-base">侍_未来</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACETAS */}
      <section id="facetas" className="relative border-y border-border bg-[oklch(0.15_0.06_280/0.5)]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="font-jp text-sm text-[oklch(0.82_0.18_220)]">// 多面性</div>
              <h2 className="mt-2 font-display text-4xl font-black sm:text-5xl">
                <span className="text-foreground">FACETAS</span>{" "}
                <span className="text-[oklch(0.65_0.27_295)] text-glow">/</span>{" "}
                <span className="bg-gradient-to-r from-[oklch(0.82_0.18_220)] to-[oklch(0.7_0.28_330)] bg-clip-text text-transparent">CAPAS</span>
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              No soy una sola cosa. Soy todas a la vez — entrenando, creando, fabricando y protegiendo sistemas.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facets.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group relative clip-cyber border border-border bg-card/80 p-6 backdrop-blur transition hover:border-[oklch(0.65_0.27_295/0.6)]">
                <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.65_0.27_295/0)] to-[oklch(0.82_0.18_220/0)] opacity-0 transition group-hover:opacity-100" style={{ backgroundImage: "linear-gradient(135deg, oklch(0.65 0.27 295 / 0.12), oklch(0.82 0.18 220 / 0.08))" }} />
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)] text-background">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="relative">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 text-center">
            <div className="font-jp text-sm text-[oklch(0.82_0.18_220)]">// ギャラリー</div>
            <h2 className="mt-2 font-display text-4xl font-black sm:text-5xl">
              <span className="text-foreground">GAL</span>
              <span className="bg-gradient-to-r from-[oklch(0.82_0.18_220)] via-[oklch(0.65_0.27_295)] to-[oklch(0.7_0.28_330)] bg-clip-text text-transparent">ERÍA</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Fotos, videos y creaciones. Aquí puedes reemplazar imágenes y agregar nuevos proyectos fácilmente.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => {
              const isExternal = item.type === "video" && item.url;
              const Wrapper = isExternal ? "a" : "div";
              const wrapperProps = isExternal
                ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <Wrapper
                  key={item.title}
                  {...wrapperProps}
                  className="group relative block clip-cyber border border-border bg-card overflow-hidden transition hover:-translate-y-1 hover:border-[oklch(0.65_0.27_295/0.6)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={1024}
                      height={768}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background/60 backdrop-blur border border-[oklch(0.82_0.18_220/0.5)] text-[oklch(0.82_0.18_220)] transition group-hover:scale-110 group-hover:bg-[oklch(0.65_0.27_295)] group-hover:text-background">
                          <Play className="h-6 w-6 fill-current" />
                        </div>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs font-medium backdrop-blur">
                      {item.type === "photo" ? <ImageIcon className="h-3 w-3" /> : <Clapperboard className="h-3 w-3" />}
                      <span className="uppercase tracking-wider">{item.category}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.type === "video" ? "Ver en " + item.category : "Galería de fotos"}
                    </p>
                  </div>
                  {isExternal && (
                    <ExternalLink className="absolute bottom-5 right-5 h-4 w-4 text-muted-foreground transition group-hover:text-[oklch(0.82_0.18_220)]" />
                  )}
                </Wrapper>
              );
            })}
          </div>

          {/* Video highlights */}
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {videoHighlights.map((v) => {
              const Icon = v.icon;
              return (
                <a
                  key={v.platform}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 clip-cyber border border-border bg-card p-4 transition hover:border-[oklch(0.65_0.27_295/0.6)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)] text-background">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-foreground">{v.platform}</div>
                    <div className="truncate text-sm text-muted-foreground">{v.title}</div>
                  </div>
                  <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-[oklch(0.82_0.18_220)]" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTAFOLIO */}
      <section id="portafolio" className="relative border-y border-border bg-[oklch(0.15_0.06_280/0.3)]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 text-center">
            <div className="font-jp text-sm text-[oklch(0.82_0.18_220)]">// 作品集</div>
            <h2 className="mt-2 font-display text-4xl font-black sm:text-5xl">
              <span className="text-foreground">PORT</span>
              <span className="bg-gradient-to-r from-[oklch(0.82_0.18_220)] via-[oklch(0.65_0.27_295)] to-[oklch(0.7_0.28_330)] bg-clip-text text-transparent">AFOLIO</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Cada perfil es una entrada a un mundo distinto: marcial, artístico, técnico o creativo.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block clip-cyber border border-border bg-card p-6 transition hover:-translate-y-1"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.accent}`} />
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br ${s.accent} text-background`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground transition group-hover:text-[oklch(0.82_0.18_220)]" />
                  </div>
                  <div className="mt-5">
                    <div className="font-display text-xs uppercase tracking-widest text-[oklch(0.82_0.18_220)]">{s.handle}</div>
                    <h3 className="mt-1 font-display text-lg font-bold text-foreground">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA / CONECTAR */}
      <section
        id="conectar"
        className="relative overflow-hidden border-t border-border"
        style={{
          backgroundImage: `linear-gradient(oklch(0.13 0.04 280 / 0.85), oklch(0.13 0.04 280 / 0.95)), url(${patternImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="font-jp text-sm text-[oklch(0.82_0.18_220)]">// 接続</div>
          <h2 className="mt-2 font-display text-4xl font-black sm:text-6xl">
            <span className="bg-gradient-to-r from-[oklch(0.82_0.18_220)] via-[oklch(0.65_0.27_295)] to-[oklch(0.7_0.28_330)] bg-clip-text text-transparent text-glow">
              ¿COLABORAMOS?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Ya sea para una colaboración artística, un encargo de impresión 3D,
            un proyecto de ciberseguridad o simplemente conectar — elige tu canal.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                  className="group flex h-12 w-12 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition hover:border-[oklch(0.65_0.27_295)] hover:text-[oklch(0.82_0.18_220)]"
                  style={{ transition: "all 0.2s" }}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center clip-cyber bg-gradient-to-br from-[oklch(0.65_0.27_295)] to-[oklch(0.82_0.18_220)]">
              <span className="font-display text-sm font-black text-background">J</span>
            </div>
            <div className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Josh Rod © {new Date().getFullYear()}
            </div>
          </div>
          <div className="font-jp text-xs text-muted-foreground">
            戦士の道は終わらない · El camino del guerrero no termina
          </div>
        </div>
      </footer>
    </main>
  );
}
