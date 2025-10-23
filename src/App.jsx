// React
import { useState, useRef } from "react";
// Estilos
import "./App.css";
// Headless UI
import { Menu } from "@headlessui/react";
import { motion, useAnimationFrame } from "motion/react";
// Imágenes
import imgProfile from "./assets/img/img_profile.png";
import imgProfileLeft from "./assets/img/img_profile_left.png";
import imgProfileFront from "./assets/img/img_profile_front.png";
// Material UI
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Typewriter } from "react-simple-typewriter";


function App() {
  return (
    <div className="w-full">
      <Header />
      <main className="">
        <Hero />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

// Header fijo
function Header() {

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 80; // altura de tu header en px (ajusta si cambia)
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#262626] z-50 shadow-md">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-3 sm:p-4 md:p-6 text-white font-playfair">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-green-400">&lt; MO /&gt;</h2>

        <ul className="hidden md:flex gap-3 md:gap-6 text-white font-medium">
          <li>
            <button onClick={() => scrollToSection("hero")} className="hover:text-green-400 transition">
              Inicio
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection("about")} className="hover:text-green-400 transition">
              Servicios
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection("contact")} className="hover:text-green-400 transition">
              Contacto
            </button>
          </li>
        </ul>

        <Menu as="div" className="relative md:hidden">
          <Menu.Button className="text-white text-lg">☰</Menu.Button>
          <Menu.Items className="absolute right-0 mt-1 w-36 bg-[#262626] shadow-lg rounded-md">
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => scrollToSection("hero")}
                  className={`${active ? 'bg-green-400 text-[#262626]' : ''} block px-3 py-2 text-sm w-full text-left`}
                >
                  Inicio
                </button>
              )}
            </Menu.Item>
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => scrollToSection("about")}
                  className={`${active ? 'bg-green-400 text-[#262626]' : ''} block px-3 py-2 text-sm w-full text-left`}
                >
                  Servicios
                </button>
              )}
            </Menu.Item>
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => scrollToSection("contact")}
                  className={`${active ? 'bg-green-400 text-[#262626]' : ''} block px-3 py-2 text-sm w-full text-left`}
                >
                  Contacto
                </button>
              )}
            </Menu.Item>
          </Menu.Items>
        </Menu>
      </nav>
    </header>
  );
}


function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-10 sm:pt-20 md:pt-24 h-auto min-h-[60vh] sm:min-h-[80vh] md:min-h-[100vh] flex flex-col justify-center items-center text-center px-3 sm:px-4 md:px-6 bg-[#262626] text-white overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-6 md:gap-10 w-full max-w-6xl">
        
        {/* Imagen perfil */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-green-400 shadow-lg"
        >
          <img
            src={imgProfile}
            alt="Matías Oyarzo"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Texto */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 flex items-center gap-2 sm:gap-3 md:gap-4 uppercase"
          >
            <span className="text-green-400 font-mono text-xl sm:text-2xl md:text-4xl">&lt;/&gt;</span>
            MATÍAS OYARZO
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-1 max-w-md sm:max-w-lg text-gray-300 text-xs sm:text-sm md:text-lg leading-snug tracking-wide uppercase"
          >
            EXPERIENCIAS DIGITALES LIMPIAS, FUNCIONALES Y ATRACTIVAS.
          </motion.p>

          <motion.a
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            href="#about"
            className="mt-4 sm:mt-6 inline-flex border-2 border-white bg-transparent text-white font-semibold rounded-lg shadow-lg hover:bg-white hover:text-[#262626] transition-all px-6 py-3 text-sm sm:text-base md:text-lg uppercase tracking-wide"
          >
            Contactarme
          </motion.a>
        </div>
      </div>

      {/* Cubo 3D animado */}
      <div className="absolute bottom-5 sm:bottom-10 right-10 sm:right-20 opacity-70">
        <AnimatedCube />
      </div>
    </section>
  )
}


function AnimatedCube() {
  const ref = useRef(null);

  useAnimationFrame((t) => {
    if (!ref.current) return;
    const rotate = Math.sin(t / 10000) * 200;
    const y = (1 + Math.sin(t / 1000)) * -50;
    ref.current.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateY(${rotate}deg)`;
  });

  return (
    <div className="relative perspective w-[100px] h-[100px] sm:w-[150px] sm:h-[150px] md:w-[200px] md:h-[200px]">
      <div className="cube" ref={ref}>
        <div className="side front" />
        <div className="side left" />
        <div className="side right" />
        <div className="side top" />
        <div className="side bottom" />
        <div className="side back" />
      </div>

      <style>{`
        .perspective {
          perspective: 800px;
        }
        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
        }
        .side {
          position: absolute;
          width: 100%;
          height: 100%;
          opacity: 0.15;
          border: 1px solid white;
          background-color: rgba(255,255,255,0.08);
        }
        .front { transform: rotateY(0deg) translateZ(50px); }
        .right { transform: rotateY(90deg) translateZ(50px); }
        .back { transform: rotateY(180deg) translateZ(50px); }
        .left { transform: rotateY(-90deg) translateZ(50px); }
        .top { transform: rotateX(90deg) translateZ(50px); }
        .bottom { transform: rotateX(-90deg) translateZ(50px); }
      `}</style>
    </div>
  );
}


function Services() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-[92px]" // 👈 scroll margin igual a la altura del header
    >
      {/* 🔹 Título sección */}
      <Box className="bg-[#9e9595] px-4 sm:px-8 md:px-16 py-4 sm:py-6 md:py-8 w-full text-left">
        <h3 className="text-lg sm:text-2xl md:text-3xl text-black uppercase tracking-wide">
          Servicios
        </h3>
      </Box>

      {/* 🔹 Contenedor general */}
      <Box className="bg-white w-full min-h-[100vh] flex flex-col md:flex-row shadow-inner">
        {/* 🖼 Columna izquierda (más angosta y alineada con el título) */}
        <Box
          className="w-full md:w-[28%] flex justify-center items-center p-8 md:p-10 bg-white"
          sx={{
            position: { md: "sticky" },
            top: { md: "88px" }, // altura del header
            height: { md: "calc(100vh - 92px)" },
          }}
        >
          <img
            src={imgProfileLeft}
            alt="Perfil Matías Oyarzo"
            className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-green-400 shadow-lg"
          />
        </Box>

        {/* 💬 Columna derecha (texto animado y presentación) */}
        <Box className="w-full md:w-[72%] flex flex-col justify-center p-8 md:p-20">
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl"
          >
            {/* 👋 Encabezado de bienvenida */}
            <Typography
              variant="h5"
              className="text-gray-800 font-semibold mb-4 tracking-tight"
            >
              Hola, soy <span className="text-green-600">Matías Oyarzo</span>
            </Typography>

            {/* 🧠 Texto con animación typewriter */}
            <Typography
              variant="body1"
              color="text.primary"
              className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-700"
              sx={{ minHeight: "5rem" }}
            >
              <Typewriter
                words={[
                  "Soy un desarrollador web apasionado.",
                  "Me especializo en React, Tailwind CSS y PHP.",
                  "Transformo ideas en experiencias digitales funcionales y atractivas.",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={55}
                deleteSpeed={40}
                delaySpeed={1200}
              />
            </Typography>

            {/* 💡 Texto secundario opcional */}
            <Typography
              variant="body2"
              className="text-gray-500 mt-6 leading-snug max-w-xl"
            >
              Me encanta crear interfaces limpias, intuitivas y bien estructuradas.  
              Creo firmemente que un buen diseño y un código sólido pueden marcar la diferencia.
            </Typography>
          </motion.div>
        </Box>
      </Box>
    </section>
  );
}

// Contact
function Contact() {
  return (
    <section id="contact" className="w-full scroll-mt-[92px]">
      {/* Título sección */}
      <div className="bg-[#9e9595] px-4 sm:px-6 md:px-12 py-3 sm:py-4 md:py-6 w-full text-left">
        <h3 className="text-lg sm:text-2xl md:text-3xl text-black uppercase tracking-wide">
          Contacto
        </h3>
      </div>

      {/* Contenedor general */}
      <motion.div
        className="bg-white w-full min-h-[40vh] sm:min-h-[50vh] md:min-h-[80vh] px-4 sm:px-6 md:px-12 py-4 sm:py-6 md:py-8 flex flex-col md:flex-row items-center shadow-inner gap-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Box
          className="w-full md:w-[28%] flex justify-center items-center p-8 md:p-10 bg-white"
          sx={{
            position: { md: "sticky" },
            top: { md: "88px" }, // altura del header
            height: { md: "calc(100vh - 92px)" },
          }}
        >
          <img
            src={imgProfileFront}
            alt="Perfil Matías Oyarzo"
            className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-green-400 shadow-lg"
          />
        </Box>


        {/* Formulario a la derecha */}
        <motion.form
          className="w-full md:w-2/3 max-w-md sm:max-w-lg flex flex-col gap-3"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Formulario enviado!");
          }}
        >
          <input
            type="text"
            placeholder="Nombre"
            className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 text-sm sm:text-base"
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 text-sm sm:text-base"
            required
          />
          <textarea
            placeholder="Mensaje"
            className="w-full px-2 sm:px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 resize-none text-sm sm:text-base"
            rows={3}
            required
          ></textarea>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-400 text-[#262626] font-semibold rounded-lg px-5 py-2 shadow-lg hover:bg-green-500 transition text-sm sm:text-base uppercase"
          >
            Enviar
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
}




// Footer
function Footer() {
  return (
    <footer className="py-3 sm:py-4 md:py-6 text-center bg-black text-gray-400 text-sm sm:text-base">
      © 2025 Matías Oyarzo. Todos los derechos reservados.
    </footer>
  );
}


export default App;
