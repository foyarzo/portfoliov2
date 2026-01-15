import { useMemo, useRef, useState } from "react";
import "./App.css";
import { Menu } from "@headlessui/react";
import { motion, AnimatePresence, useAnimationFrame } from "framer-motion";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";

import imgProfile from "./assets/img/img_profile.png";
import imgProfileLeft from "./assets/img/img_profile_left.png";
import imgProfileFront from "./assets/img/img_profile_front.png";

const HEADER_OFFSET = 80;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const top =
    el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;

  window.scrollTo({ top, behavior: "smooth" });
}

function App() {
  return (
    <div className="w-full">
      <Header />
      <main>
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-[#262626] z-50 shadow-md">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-3 sm:p-4 md:p-6 text-white font-playfair">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-green-400">
          &lt; MO /&gt;
        </h2>

        <ul className="hidden md:flex gap-3 md:gap-6 text-white font-medium">
          <li>
            <button
              onClick={() => scrollToId("hero")}
              className="hover:text-green-400 transition"
            >
              Inicio
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToId("about")}
              className="hover:text-green-400 transition"
            >
              Servicios
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToId("contact")}
              className="hover:text-green-400 transition"
            >
              Contacto
            </button>
          </li>
        </ul>

        <Menu as="div" className="relative md:hidden">
          <Menu.Button className="text-white text-lg">☰</Menu.Button>
          <Menu.Items className="absolute right-0 mt-1 w-36 bg-[#262626] shadow-lg rounded-md">
            <NavItem id="hero">Inicio</NavItem>
            <NavItem id="about">Servicios</NavItem>
            <NavItem id="contact">Contacto</NavItem>
          </Menu.Items>
        </Menu>
      </nav>
    </header>
  );
}

function NavItem({ id, children }) {
  return (
    <Menu.Item>
      {({ active }) => (
        <button
          onClick={() => scrollToId(id)}
          className={[
            "block px-3 py-2 text-sm w-full text-left",
            active ? "bg-green-400 text-[#262626]" : "",
          ].join(" ")}
        >
          {children}
        </button>
      )}
    </Menu.Item>
  );
}

function Hero() {
  const chips = useMemo(
    () => ["React", "Tailwind", "PHP", "WordPress", "UI/UX", "APIs"],
    []
  );

  return (
    <section
      id="hero"
      className="relative pt-16 sm:pt-24 md:pt-28 min-h-[85vh] md:min-h-[100vh] flex items-center bg-[#262626] text-white overflow-hidden"
    >
      <HeroBackdrop />

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-white/80">
                Disponible para proyectos — 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="mt-5 text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
            >
              <span className="text-green-400 font-mono">&lt;/&gt;</span>{" "}
              Matías Oyarzo
              <span className="text-green-400">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-4 text-sm sm:text-base md:text-lg text-white/75 max-w-xl mx-auto md:mx-0"
            >
              Desarrollo experiencias digitales limpias, rápidas y atractivas.
              Desde landing pages que convierten hasta dashboards y sistemas web
              con foco en negocio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-5 flex flex-wrap justify-center md:justify-start gap-2"
            >
              {chips.map((t) => (
                <span
                  key={t}
                  className="text-xs sm:text-sm px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 transition"
                >
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start"
            >
              <Button
                variant="contained"
                href="#contact"
                sx={{
                  backgroundColor: "#4ade80",
                  color: "#262626",
                  "&:hover": { backgroundColor: "#22c55e" },
                  borderRadius: 2,
                  py: 1.2,
                  px: 3,
                  boxShadow: "none",
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                Hablemos
              </Button>

              <Button
                variant="outlined"
                href="#about"
                sx={{
                  borderColor: "rgba(255,255,255,0.25)",
                  color: "#fff",
                  "&:hover": { borderColor: "rgba(255,255,255,0.5)" },
                  borderRadius: 2,
                  py: 1.2,
                  px: 3,
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                Ver servicios
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="mt-6 flex items-center justify-center md:justify-start gap-6 text-xs sm:text-sm text-white/55"
            >
              <span>⚡ Performance primero</span>
              <span>🧠 UX pensado</span>
              <span>🧩 Código escalable</span>
            </motion.div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <HeroProfileCard />
          </div>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-8 right-10 opacity-70">
        <AnimatedCube />
      </div>

      <ScrollHint />
    </section>
  );
}

function HeroProfileCard() {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative w-full max-w-sm"
    >
      <div className="absolute -inset-4 rounded-3xl bg-green-400/10 blur-2xl" />

      <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-green-400/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-2xl" />

        <div className="flex items-center gap-4">
          <motion.div
            animate={hover ? { rotate: 2, scale: 1.02 } : { rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="w-20 h-20 rounded-2xl overflow-hidden border border-white/10"
          >
            <img
              src={imgProfile}
              alt="Matías Oyarzo O."
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div>
            <div className="text-sm text-white/60">FullStack Developer</div>
            <div className="text-lg font-bold">Matías Oyarzo</div>
            <div className="text-xs text-white/55 mt-1">
              Temuco · Chile · Remoto/Hybrid
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { k: "Proyectos", v: "Web" },
            { k: "Foco", v: "UX" },
            { k: "Stack", v: "React/PHP" },
          ].map((x) => (
            <div
              key={x.k}
              className="rounded-2xl border border-white/10 bg-black/10 p-3"
            >
              <div className="text-[10px] text-white/55">{x.k}</div>
              <div className="text-xs font-semibold text-white/85 mt-1">
                {x.v}
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {hover && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="text-xs text-white/60">
                Entrega típica:
              </div>
              <div className="mt-1 text-sm font-semibold text-white/90">
                Diseño + desarrollo + deploy (con buenas prácticas)
              </div>
              <div className="mt-2 text-xs text-white/55">
                Tip: baja y revisa “Servicios” para ver todo lo que puedo armar.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function HeroBackdrop() {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-green-400/10 rounded-full blur-3xl" />
        <div className="absolute top-40 -right-24 w-[520px] h-[520px] bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-black/30 blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />
    </>
  );
}

function ScrollHint() {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="flex flex-col items-center gap-2 text-white/60"
      >
        <span className="text-xs">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
        >
          <div className="w-1 h-1 rounded-full bg-white/50" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function AnimatedCube() {
  const ref = useRef(null);

  useAnimationFrame((t) => {
    const el = ref.current;
    if (!el) return;

    const rotate = Math.sin(t / 10000) * 200;
    const y = (1 + Math.sin(t / 1000)) * -50;

    el.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateY(${rotate}deg)`;
  });

  return (
    <div className="relative perspective w-[120px] h-[120px] md:w-[200px] md:h-[200px]">
      <div className="cube" ref={ref}>
        <div className="side front" />
        <div className="side left" />
        <div className="side right" />
        <div className="side top" />
        <div className="side bottom" />
        <div className="side back" />
      </div>

      <style>{`
        .perspective { perspective: 900px; }
        .cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; }
        .side { position: absolute; width: 100%; height: 100%; opacity: 0.18; border: 1px solid rgba(255,255,255,0.55); background-color: rgba(255,255,255,0.06); }
        .front { transform: rotateY(0deg) translateZ(60px); }
        .right { transform: rotateY(90deg) translateZ(60px); }
        .back { transform: rotateY(180deg) translateZ(60px); }
        .left { transform: rotateY(-90deg) translateZ(60px); }
        .top { transform: rotateX(90deg) translateZ(60px); }
        .bottom { transform: rotateX(-90deg) translateZ(60px); }
      `}</style>
    </div>
  );
}

function Services() {
  const [active, setActive] = useState("web");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(true);

  const services = useMemo(
    () => [
      {
        id: "web",
        title: "Web Apps Modernas",
        short: "React + Tailwind + performance",
        icon: "⚡",
        tags: ["React", "Tailwind", "UI/UX", "SPA"],
        bullets: [
          "Interfaces limpias, rápidas y responsivas.",
          "Componentes reutilizables y escalables.",
          "Animaciones sutiles para sensación premium.",
        ],
        outcomes: [
          { label: "Tiempo de carga", value: "< 2s (objetivo)" },
          { label: "Diseño", value: "Mobile-first" },
          { label: "SEO", value: "Mejoras técnicas" },
        ],
        cta: { label: "Quiero una web moderna", href: "#contact" },
        highlight:
          "Ideal si quieres una web profesional que se sienta fluida y actual.",
      },
      {
        id: "systems",
        title: "Sistemas & Paneles Admin",
        short: "Dashboards claros y data-driven",
        icon: "🧩",
        tags: ["PHP", "MySQL", "Dashboards", "APIs"],
        bullets: [
          "Paneles con filtros, tablas y métricas claras.",
          "Integración con APIs/servicios (pagos, UF, etc.).",
          "Optimización de consultas y rendimiento.",
        ],
        outcomes: [
          { label: "Datos", value: "En tiempo real" },
          { label: "Reportes", value: "Exportables" },
          { label: "Accesos", value: "Roles & permisos" },
        ],
        cta: { label: "Necesito un dashboard", href: "#contact" },
        highlight:
          "Perfecto para operaciones: ventas, logística, arriendos, inventario.",
      },
      {
        id: "ecom",
        title: "E-commerce & Catálogos",
        short: "Catálogos que venden",
        icon: "🛒",
        tags: ["WooCommerce", "WordPress", "Catálogo", "Conversión"],
        bullets: [
          "Catálogos atractivos con UX orientado a conversión.",
          "Filtros por categorías, atributos y búsqueda rápida.",
          "Optimización de performance e imágenes.",
        ],
        outcomes: [
          { label: "UX", value: "Compra sin fricción" },
          { label: "Catálogo", value: "Escalable" },
          { label: "Velocidad", value: "Optimizada" },
        ],
        cta: { label: "Quiero vender online", href: "#contact" },
        highlight: "Si tu catálogo hoy se siente pesado, acá hay una mejora real.",
      },
      {
        id: "ux",
        title: "UX/UI & Rediseño",
        short: "De “se ve ok” a “wow”",
        icon: "🎨",
        tags: ["UI", "UX", "Design System", "Prototipos"],
        bullets: [
          "Rediseño visual + orden de información (menos ruido).",
          "Mejor jerarquía, espaciado, tipografía y estados.",
          "Micro-interacciones para sensación de calidad.",
        ],
        outcomes: [
          { label: "Consistencia", value: "Design system" },
          { label: "Claridad", value: "Jerarquía visual" },
          { label: "Interacción", value: "Micro UX" },
        ],
        cta: { label: "Quiero mejorar UX/UI", href: "#contact" },
        highlight: "Si tu producto ya funciona, lo hacemos sentir de alto nivel.",
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) => {
      const hay =
        `${s.title} ${s.short} ${s.tags.join(" ")} ${s.bullets.join(" ")} ${s.highlight}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, services]);

  const selected = services.find((s) => s.id === active) || services[0];

  return (
    <section id="about" className="w-full scroll-mt-[92px]">
      <Box className="bg-[#9e9595] px-4 sm:px-8 md:px-16 py-4 sm:py-6 md:py-8 w-full text-left">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h3 className="text-lg sm:text-2xl md:text-3xl text-black uppercase tracking-wide">
            Servicios
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="text-xs sm:text-sm px-3 py-2 rounded-lg bg-black/10 hover:bg-black/15 transition"
            >
              {expanded ? "Modo compacto" : "Modo detalle"}
            </button>

            <div className="hidden md:block">
              <TextField
                size="small"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar servicio (ej: React, dashboard...)"
                sx={{
                  minWidth: 320,
                  backgroundColor: "rgba(255,255,255,0.35)",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>

        <div className="md:hidden mt-3">
          <TextField
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar servicio (ej: React, dashboard...)"
            fullWidth
            sx={{
              backgroundColor: "rgba(255,255,255,0.35)",
              borderRadius: 2,
            }}
          />
        </div>
      </Box>

      <Box className="bg-white w-full min-h-[100vh] flex flex-col md:flex-row shadow-inner">
        <Box
          className="w-full md:w-[28%] flex justify-center items-center p-8 md:p-10 bg-white"
          sx={{
            position: { md: "sticky" },
            top: { md: "88px" },
            height: { md: "calc(100vh - 92px)" },
          }}
        >
          <div className="flex flex-col items-center gap-4 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-2 rounded-full bg-green-400/20 blur-xl" />
              <img
                src={imgProfileLeft}
                alt="Perfil Matías Oyarzo"
                className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-green-400 shadow-lg"
              />
            </motion.div>

            <div className="w-full max-w-xs">
              <Typography
                variant="subtitle2"
                className="text-gray-700 font-semibold"
              >
                Stack que uso
              </Typography>
              <div className="mt-2 flex flex-wrap gap-2">
                {["React", "Tailwind", "PHP", "MySQL", "WordPress", "APIs"].map(
                  (t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-full bg-black/5 border border-black/10"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>

              <Divider className="my-4" />

              <Typography
                variant="caption"
                className="text-gray-500 leading-snug block"
              >
                Tip: elige una tarjeta para ver detalles, resultados y ejemplos de
                entrega.
              </Typography>
            </div>
          </div>
        </Box>

        <Box className="w-full md:w-[72%] flex flex-col justify-center p-6 sm:p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map((s) => {
              const isActive = s.id === active;
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(s.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={[
                    "text-left rounded-2xl border p-5 transition shadow-sm",
                    isActive
                      ? "border-green-400 bg-green-50"
                      : "border-black/10 bg-white hover:bg-black/[0.02]",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{s.icon}</span>
                        <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                          {s.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{s.short}</p>
                    </div>

                    <span
                      className={[
                        "text-xs px-2 py-1 rounded-full border",
                        isActive
                          ? "border-green-400 text-green-700 bg-white"
                          : "border-black/10 text-gray-600 bg-white",
                      ].join(" ")}
                    >
                      {isActive ? "Seleccionado" : "Ver"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.tags.slice(0, expanded ? 6 : 3).map((t) => (
                      <span
                        key={t}
                        className={[
                          "text-xs px-2 py-1 rounded-full",
                          isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-black/5 text-gray-700",
                        ].join(" ")}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <AnimatePresence>
                    {expanded && isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {s.outcomes.map((o) => (
                            <div
                              key={o.label}
                              className="rounded-xl border border-black/10 bg-white p-3"
                            >
                              <div className="text-xs text-gray-500">
                                {o.label}
                              </div>
                              <div className="text-sm font-semibold text-gray-900">
                                {o.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        <p className="mt-4 text-sm text-gray-700">
                          {s.highlight}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <Typography
                      variant="h6"
                      className="text-gray-900 font-semibold"
                    >
                      {selected.icon} {selected.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      className="text-gray-600 mt-1"
                    >
                      {selected.short}
                    </Typography>
                  </div>

                  <Stack direction="row" spacing={1} className="flex-wrap">
                    {selected.tags.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        variant="outlined"
                        size="small"
                        sx={{
                          borderColor: "rgba(0,0,0,0.12)",
                          backgroundColor: "rgba(0,0,0,0.02)",
                        }}
                      />
                    ))}
                  </Stack>
                </div>

                <Divider className="my-5" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Typography
                      variant="subtitle2"
                      className="text-gray-800 font-semibold"
                    >
                      Qué incluye
                    </Typography>
                    <ul className="mt-2 space-y-2 text-sm text-gray-700">
                      {selected.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-1 text-green-600">●</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-black/[0.02] border border-black/10 p-4">
                    <Typography
                      variant="subtitle2"
                      className="text-gray-800 font-semibold"
                    >
                      Entrega típica
                    </Typography>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {selected.outcomes.map((o) => (
                        <div key={o.label} className="rounded-xl bg-white p-3">
                          <div className="text-xs text-gray-500">{o.label}</div>
                          <div className="text-sm font-semibold text-gray-900">
                            {o.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row gap-2">
                      <Button
                        variant="contained"
                        href={selected.cta.href}
                        sx={{
                          backgroundColor: "#4ade80",
                          color: "#262626",
                          "&:hover": { backgroundColor: "#22c55e" },
                          borderRadius: 2,
                          boxShadow: "none",
                        }}
                        fullWidth
                      >
                        {selected.cta.label}
                      </Button>

                      <Button
                        variant="outlined"
                        onClick={() => scrollToId("contact")}
                        sx={{ borderRadius: 2 }}
                        fullWidth
                      >
                        Cotizar / Hablemos
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-xs text-gray-500">
                  Pro tip: si quieres, puedo agregar “casos” (mini proyectos) con
                  mockups, métricas y testimonios.
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { k: "Respuesta rápida", v: "Mensajes claros y sin vueltas" },
              { k: "Calidad visual", v: "Detalles finos en UI y animaciones" },
              { k: "Enfoque negocio", v: "Priorizo conversión y eficiencia" },
            ].map((x) => (
              <div
                key={x.k}
                className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
              >
                <div className="text-sm font-semibold text-gray-900">{x.k}</div>
                <div className="text-sm text-gray-600 mt-1">{x.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-2 bg-black/[0.03] hover:bg-black/[0.06] transition"
            >
              <span className="text-sm font-semibold text-gray-900">
                ¿Listo para armar algo bacán?
              </span>
              <span className="text-lg">→</span>
            </a>
          </div>
        </Box>
      </Box>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <section id="contact" className="w-full scroll-mt-[92px]">
      <div className="bg-[#9e9595] px-4 sm:px-6 md:px-12 py-3 sm:py-4 md:py-6 w-full text-left">
        <h3 className="text-lg sm:text-2xl md:text-3xl text-black uppercase tracking-wide">
          Contacto
        </h3>
      </div>

      <motion.div
        className="bg-white w-full min-h-[50vh] md:min-h-[80vh] px-4 sm:px-6 md:px-12 py-6 md:py-10 flex flex-col md:flex-row items-center gap-8 shadow-inner"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Columna izquierda */}
        <Box
          className="w-full md:w-[30%] flex justify-center items-center"
          sx={{
            position: { md: "sticky" },
            top: { md: "88px" },
          }}
        >
          <div className="text-center max-w-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto w-40 h-40 md:w-56 md:h-56"
            >
              <div className="absolute -inset-3 rounded-full bg-green-400/20 blur-xl" />
              <img
                src={imgProfileFront}
                alt="Matías Oyarzo"
                className="relative w-full h-full rounded-full object-cover border-4 border-green-400 shadow-lg"
              />
            </motion.div>

            <Typography
              variant="h6"
              className="mt-4 font-semibold text-gray-900"
            >
              ¿Hablamos?
            </Typography>

            <Typography
              variant="body2"
              className="mt-2 text-gray-600 leading-snug"
            >
              Cuéntame brevemente tu idea o proyecto.  
              Te responderé con una propuesta clara y sin vueltas.
            </Typography>

            <Divider className="my-4" />

            <Typography
              variant="caption"
              className="text-gray-500 block"
            >
              ⏱ Respuesta habitual: 24–48 hrs  
              <br />
              💬 Lenguaje claro, sin tecnicismos innecesarios
            </Typography>
          </div>
        </Box>

        {/* Formulario */}
        <Box className="w-full md:w-[70%] flex justify-center">
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-white rounded-2xl border border-black/10 p-6 sm:p-8 shadow-sm flex flex-col gap-4"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 16, opacity: 0 }}
              >
                <Typography
                  variant="h6"
                  className="font-semibold text-gray-900"
                >
                  Envíame un mensaje
                </Typography>

                <Typography
                  variant="body2"
                  className="text-gray-600"
                >
                  Completa el formulario y coordinamos.
                </Typography>

                <TextField
                  label="Nombre"
                  size="small"
                  required
                  fullWidth
                />

                <TextField
                  label="Correo electrónico"
                  type="email"
                  size="small"
                  required
                  fullWidth
                />

                <TextField
                  label="Mensaje"
                  multiline
                  rows={4}
                  size="small"
                  required
                  fullWidth
                />

                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    backgroundColor: "#4ade80",
                    color: "#262626",
                    "&:hover": { backgroundColor: "#22c55e" },
                    borderRadius: 2,
                    py: 1.2,
                    boxShadow: "none",
                  }}
                >
                  {loading ? "Enviando..." : "Enviar mensaje"}
                </Button>

                <Typography
                  variant="caption"
                  className="text-gray-500 text-center"
                >
                  No spam. No ventas agresivas. Solo conversación clara.
                </Typography>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="w-full max-w-lg rounded-2xl border border-green-400 bg-green-50 p-8 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="text-4xl mb-2">✅</div>

                <Typography
                  variant="h6"
                  className="font-semibold text-gray-900"
                >
                  Mensaje enviado
                </Typography>

                <Typography
                  variant="body2"
                  className="text-gray-700 mt-2"
                >
                  Gracias por escribir.  
                  Te responderé lo antes posible.
                </Typography>

                <Button
                  onClick={() => setSent(false)}
                  variant="outlined"
                  sx={{ mt: 4, borderRadius: 2 }}
                >
                  Enviar otro mensaje
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-3 sm:py-4 md:py-6 text-center bg-black text-gray-400 text-sm sm:text-base">
      © 2025 Matías Oyarzo. Todos los derechos reservados.
    </footer>
  );
}

export default App;
