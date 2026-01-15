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
  const chips = useMemo(() => ["React", "Tailwind", "PHP", "UX/UI"], []);

  return (
    <section
      id="hero"
      className="
        relative bg-[#262626] text-white overflow-hidden
        pt-16 sm:pt-24
        min-h-[92vh]
        lg:min-h-[110vh]
        xl:min-h-[120vh]
        flex items-center
      "
    >
      <HeroBackdrop />

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col items-center text-center gap-6 sm:gap-8 md:grid md:grid-cols-12 md:gap-10 md:items-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex justify-center md:justify-end w-full"
          >
            <HeroProfileCard />
          </motion.div>

          <div className="md:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs text-white/80">
                Disponible para proyectos — 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
            >
              <span className="text-green-400 font-mono">&lt;/&gt;</span>{" "}
              Matías Oyarzo<span className="text-green-400">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="mt-3 text-sm sm:text-base md:text-lg text-white/75 max-w-xl mx-auto md:mx-0"
            >
              Diseño y desarrollo interfaces sobrias, rápidas y claras. Enfocado
              en UX y resultados.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-4 flex flex-wrap justify-center md:justify-start gap-2"
            >
              {chips.map((t) => (
                <span
                  key={t}
                  className="text-xs sm:text-sm px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/80"
                >
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-6 flex flex-col sm:flex-row gap-3 justify-center md:justify-start"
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
                  fontWeight: 800,
                }}
                fullWidth
              >
                Hablemos
              </Button>

              <Button
                variant="outlined"
                href="#about"
                sx={{
                  borderColor: "rgba(255,255,255,0.25)",
                  color: "#fff",
                  "&:hover": {
                    borderColor: "rgba(255,255,255,0.5)",
                    backgroundColor: "rgba(255,255,255,0.06)",
                  },
                  borderRadius: 2,
                  py: 1.2,
                  px: 3,
                  textTransform: "none",
                  fontWeight: 800,
                }}
                fullWidth
              >
                Ver servicios
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-5 text-xs sm:text-sm text-white/55"
            >
              Performance · UX · Código escalable
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cubo sobrio: solo desktop */}
      <div className="hidden lg:block absolute right-10 xl:right-16 top-1/2 -translate-y-1/2 pointer-events-none">
        <div className="absolute -inset-10 bg-green-400/10 blur-3xl rounded-full" />
        <div className="relative opacity-55">
          <AnimatedCube />
        </div>
      </div>

      <ScrollHint />
    </section>
  );
}

function HeroProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.05 }}
      className="relative w-full max-w-xs sm:max-w-sm"
    >
      <div className="relative rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 overflow-hidden">
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-green-400/10 rounded-full blur-2xl" />

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-white/10">
            <img
              src={imgProfile}
              alt="Matías Oyarzo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-left">
            <div className="text-xs sm:text-sm text-white/60">
              FullStack Developer
            </div>
            <div className="text-base sm:text-lg font-bold text-white/90">
              Matías Oyarzo
            </div>
            <div className="text-xs text-white/55 mt-1">Temuco · Chile</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { k: "Web", v: "UI" },
            { k: "UX", v: "Claro" },
            { k: "Code", v: "Sólido" },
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
      </div>
    </motion.div>
  );
}

function HeroBackdrop() {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-[380px] h-[380px] bg-green-400/10 rounded-full blur-3xl" />
        <div className="absolute top-40 -right-24 w-[520px] h-[520px] bg-white/5 rounded-full blur-3xl" />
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
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 md:hidden">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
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
    <div className="relative perspective w-[120px] h-[120px] xl:w-[220px] xl:h-[220px]">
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

  const services = useMemo(
    () => [
      {
        id: "web",
        title: "Web Apps Modernas",
        short: "React + Tailwind, rápidas y responsivas.",
        tags: ["React", "Tailwind", "UI/UX"],
        bullets: [
          "Interfaces limpias y claras.",
          "Componentes reutilizables.",
          "Animación sutil (sin ruido).",
        ],
        cta: { label: "Hablemos de tu web", href: "#contact" },
      },
      {
        id: "systems",
        title: "Sistemas & Paneles",
        short: "Dashboards para operar con claridad.",
        tags: ["PHP", "MySQL", "APIs"],
        bullets: [
          "Filtros, tablas y reportes.",
          "Integración de servicios.",
          "Rendimiento y orden.",
        ],
        cta: { label: "Necesito un sistema", href: "#contact" },
      },
      {
        id: "ecom",
        title: "E-commerce & Catálogos",
        short: "Catálogos ágiles orientados a conversión.",
        tags: ["WordPress", "WooCommerce", "UX"],
        bullets: [
          "Navegación sin fricción.",
          "Filtros rápidos y útiles.",
          "Performance e imágenes optimizadas.",
        ],
        cta: { label: "Quiero vender online", href: "#contact" },
      },
      {
        id: "ux",
        title: "UX/UI & Rediseño",
        short: "Más claridad, mejor jerarquía visual.",
        tags: ["UI", "UX", "Design System"],
        bullets: [
          "Menos ruido, más foco.",
          "Mejor tipografía y spacing.",
          "Estados y consistencia.",
        ],
        cta: { label: "Mejorar mi UX/UI", href: "#contact" },
      },
    ],
    []
  );

  const selected = services.find((s) => s.id === active) || services[0];

  return (
    <section id="about" className="w-full scroll-mt-[92px]">
      <Box className="bg-[#9e9595] px-4 sm:px-8 md:px-16 py-4 sm:py-6 md:py-8 w-full text-left">
        <h3 className="text-lg sm:text-2xl md:text-3xl text-black uppercase tracking-wide">
          Servicios
        </h3>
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
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <img
                src={imgProfileLeft}
                alt="Perfil Matías Oyarzo"
                className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-green-400 shadow-lg"
              />
            </motion.div>

            <Typography variant="caption" className="text-gray-500 text-center">
              Elige un servicio para ver el detalle.
            </Typography>
          </div>
        </Box>

        <Box className="w-full md:w-[72%] flex flex-col justify-center p-6 sm:p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {services.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(s.id)}
                  className={[
                    "text-left rounded-2xl border p-5 transition",
                    isActive
                      ? "border-green-400 bg-green-50"
                      : "border-black/10 bg-white hover:bg-black/[0.02]",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                        {s.title}
                      </h4>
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
                      {isActive ? "Activo" : "Ver"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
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
                </button>
              );
            })}
          </div>

          <motion.div
            key={selected.id}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="mt-8 rounded-2xl border border-black/10 bg-white p-6"
          >
            <Typography variant="h6" className="text-gray-900 font-semibold">
              {selected.title}
            </Typography>
            <Typography variant="body2" className="text-gray-600 mt-1">
              {selected.short}
            </Typography>

            <Divider className="my-5" />

            <ul className="space-y-2 text-sm text-gray-700">
              {selected.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-1 text-green-600">●</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Button
                variant="contained"
                href={selected.cta.href}
                sx={{
                  backgroundColor: "#4ade80",
                  color: "#262626",
                  "&:hover": { backgroundColor: "#22c55e" },
                  borderRadius: 2,
                  boxShadow: "none",
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                {selected.cta.label}
              </Button>
            </div>
          </motion.div>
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
    <footer className="bg-black text-gray-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-5 text-center text-xs sm:text-sm">
        <span>
          © {new Date().getFullYear()} Matías Oyarzo. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}


export default App;
