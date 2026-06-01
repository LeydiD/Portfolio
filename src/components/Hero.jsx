import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import foto from "../assets/foto.jpg";
import cv from "../assets/Hoja de Vida - Leydi Durán.pdf";

// Animation configuration
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1], // Smooth ease out
    },
  },
};

function Hero({ id, t, lang }) {
  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 md:py-32"
    >
      {/* 1. Dynamic Glowing Blobs (Theme-reactive) */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-accent/20 rounded-full blur-[100px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Background elegant grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side: Name and Professional Description */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="md:col-span-7 flex flex-col items-start text-left"
        >
          {/* Greeting label */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-accent/20 mb-6 text-accent text-xs font-semibold uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            {t.greeting}
          </motion.div>

          {/* Large Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-primary leading-[1.1]"
          >
            {t.name}
          </motion.h1>

          {/* Typing Subtitle */}
          <motion.h3
            variants={itemVariants}
            className="text-2xl md:text-3xl font-semibold mb-6 tracking-wide text-accent min-h-[40px] flex items-center"
          >
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              <Typewriter
                key={lang} // Forces re-render on language change
                words={t.roles}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={60}
                deleteSpeed={35}
                delaySpeed={1800}
              />
            </span>
          </motion.h3>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-text-muted text-base md:text-lg mb-8 leading-relaxed max-w-2xl"
          >
            {t.description}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScroll("projects")}
              className="px-6 py-3 rounded-lg font-semibold text-sm bg-accent text-[#0b0b0d] hover:bg-accent/90 shadow-lg shadow-accent/20 hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              {t.ctaProjects}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                className="transform transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <button
              onClick={() => handleScroll("contact")}
              className="px-6 py-3 rounded-lg font-semibold text-sm glass-panel text-primary hover:border-accent hover:text-accent hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto flex items-center justify-center"
            >
              {t.ctaContact}
            </button>

            {/* General Resume Download placeholder */}
            <a
              href={cv}
              download="Leydi_Duran_CV.pdf"
              className="px-6 py-3 rounded-lg font-semibold text-sm text-text-muted hover:text-primary transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              {t.ctaCv}
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Glowing profile frame and glassmorphic card */}
        <div className="md:col-span-5 flex justify-center items-center relative mt-10 md:mt-0">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Ambient rotating backlights */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 via-primary/5 to-accent/30 blur-2xl opacity-75"
            ></motion.div>

            {/* Profile image container inside glass frame */}
            <div className="relative glass-panel p-3 rounded-[2.5rem] border-white/5 shadow-2xl flex items-center justify-center w-72 h-72 md:w-80 md:h-80 select-none">
              <img
                src={foto}
                alt="Leydi Alejandra Durán Rozo"
                className="w-full h-full object-cover rounded-[2rem] border-2 border-border-color/30 shadow-inner hover:scale-[1.02] transition-transform duration-500 pointer-events-none"
              />

              {/* Float code tag */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -left-4 glass-panel border-accent/20 px-3 py-2 rounded-xl text-xs font-mono text-accent flex items-center gap-1.5 shadow-lg"
              >
                <span>🌿 Node.js</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.5,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 glass-panel border-accent/20 px-3 py-2 rounded-xl text-xs font-mono text-primary flex items-center gap-1.5 shadow-lg"
              >
                <span>☕ Java & Spring</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={() => handleScroll("about")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-text-muted hover:text-accent cursor-pointer flex flex-col items-center gap-2 select-none"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.2em]">
          {lang === "es" ? "Descubrir" : "Discover"}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  );
}

export default Hero;
