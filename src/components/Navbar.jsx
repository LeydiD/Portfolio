import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { id: "hero", labelEs: "Inicio", labelEn: "Home" },
  { id: "about", labelEs: "Sobre Mí", labelEn: "About" },
  { id: "skills", labelEs: "Habilidades", labelEn: "Skills" },
  { id: "projects", labelEs: "Proyectos", labelEn: "Projects" },
  { id: "certificates", labelEs: "Certificaciones", labelEn: "Certifications" },
  { id: "contact", labelEs: "Contacto", labelEn: "Contact" },
];

// Motion Variants
const menuVariants = {
  initial: {
    y: "-100vh",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  animate: {
    y: 0,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    y: "-100vh",
    transition: { duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] },
  },
};

const navLinksVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const linkVariants = {
  initial: { y: 80, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] },
  },
  exit: {
    y: 50,
    opacity: 0,
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

function Navbar({ lang }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Small timeout to allow menu animation to close slightly or scroll smoothly
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <>
      {/* 1. Botón de Menú Superior Izquierdo (Morphing Grid Icon) */}
      <button
        onClick={toggleMenu}
        className="fixed top-6 left-6 lg:top-8 lg:left-8 z-[90] glass-panel w-12 h-12 rounded-lg flex items-center justify-center text-text-main hover:text-accent border border-border-color hover:border-accent transition-colors"
        aria-label="Toggle Navigation Menu"
      >
        <div className="relative w-6 h-6 flex flex-col justify-center items-center">
          <motion.span
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 1 : -6,
              width: isOpen ? "24px" : "20px",
            }}
            transition={{ duration: 0.3 }}
            className="absolute h-[2px] bg-current rounded-full"
          />
          <motion.span
            animate={{
              opacity: isOpen ? 0 : 1,
              x: isOpen ? -10 : 0,
            }}
            transition={{ duration: 0.2 }}
            className="absolute h-[2px] w-[20px] bg-current rounded-full"
          />
          <motion.span
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? 1 : 6,
              width: isOpen ? "24px" : "14px",
            }}
            transition={{ duration: 0.3 }}
            className="absolute h-[2px] bg-current rounded-full"
          />
        </div>
      </button>

      {/* 2. Fullscreen Overlay Menu Screen */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[85] bg-[#050507]/98 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            {/* Subtle glow decorative circles inside the menu */}
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
            
            <motion.nav
              variants={navLinksVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex flex-col items-center justify-center gap-6 md:gap-8 text-center"
            >
              {navItems.map((item, index) => {
                const label = lang === "es" ? item.labelEs : item.labelEn;
                return (
                  <div key={item.id} className="overflow-hidden py-1">
                    <motion.button
                      variants={linkVariants}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(item.id)}
                      className="text-3xl md:text-5xl font-bold tracking-tight text-text-main hover:text-accent transition-colors relative group py-2"
                    >
                      <span className="text-xs font-mono text-accent mr-3 tracking-widest opacity-65 group-hover:opacity-100 transition-opacity">
                        0{index + 1}.
                      </span>
                      {label}
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
                    </motion.button>
                  </div>
                );
              })}
            </motion.nav>

            {/* Menu footer social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.6, y: 0, transition: { delay: 0.7 } }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-12 text-xs tracking-[0.2em] font-mono text-text-muted flex gap-6"
            >
              <a
                href="https://github.com/LeydiD"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent transition-colors"
              >
                GITHUB
              </a>
              <span>/</span>
              <a
                href="https://linkedin.com/in/leydi-alejandra-durán-rozo" // Placeholder using general Linkedin URL
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent transition-colors"
              >
                LINKEDIN
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
