import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const themes = [
  { id: "obsidian", name: "Obsidian Gold", primary: "#ffffff", accent: "#e5c158", bg: "#0f0f11" },
  { id: "cyberpunk", name: "Cyberpunk", primary: "#bf5af2", accent: "#0aebff", bg: "#04020a" },
  { id: "indigo", name: "Indigo Breeze", primary: "#6366f1", accent: "#f43f5e", bg: "#070913" },
  { id: "emerald", name: "Emerald Tech", primary: "#10b981", accent: "#34d399", bg: "#030806" },
];

function Controls({ lang, setLang, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <div className="fixed top-6 right-6 lg:top-8 lg:right-8 z-[80] flex items-center gap-4">
      {/* 
        1. PREMIUM SLIDING PILL LANGUAGE TOGGLE (Completely different from Saimer's text toggle):
        A sliding glass track switch with spring-loaded selector bubble.
      */}
      <div 
        onClick={toggleLanguage}
        className="glass-panel w-20 h-[38px] rounded-full flex items-center justify-between p-1 cursor-pointer select-none border border-border-color/30 relative"
        role="button"
        aria-label="Toggle Language"
      >
        {/* Sliding active highlight background */}
        <motion.div
          className="absolute top-1 bottom-1 w-[34px] rounded-full bg-accent"
          animate={{
            x: lang === "es" ? 0 : 38,
          }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
        />

        {/* Option ES */}
        <span className={`text-[10px] font-extrabold w-1/2 text-center z-10 tracking-widest transition-colors duration-300 ${
          lang === "es" ? "text-[#0b0b0d]" : "text-text-muted hover:text-text-main"
        }`}>
          ES
        </span>

        {/* Option EN */}
        <span className={`text-[10px] font-extrabold w-1/2 text-center z-10 tracking-widest transition-colors duration-300 ${
          lang === "en" ? "text-[#0b0b0d]" : "text-text-muted hover:text-text-main"
        }`}>
          EN
        </span>
      </div>

      {/* 2. Palette Selector Button */}
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="glass-panel text-text-main hover:text-accent border border-border-color/30 hover:border-accent w-[38px] h-[38px] rounded-lg flex items-center justify-center transition-colors"
          aria-label="Change Theme Palette"
        >
          {/* Palette SVG Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
          </svg>
        </motion.button>

        {/* Dropdown Theme List */}
        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Overlay cover to close dropdown */}
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)}></div>
              
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute right-0 mt-3 w-48 rounded-xl glass-panel p-2 shadow-2xl z-20 border border-border-color/30"
              >
                <div className="text-[10px] uppercase font-bold tracking-[0.2em] px-3 pt-2 pb-1 text-text-muted mb-1">
                  {lang === "es" ? "Elegir Tema" : "Select Theme"}
                </div>
                
                <div className="flex flex-col gap-1">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTheme(t.id);
                        setMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                        theme === t.id
                          ? "bg-accent/10 text-accent font-semibold"
                          : "text-text-main hover:bg-white/5"
                      }`}
                    >
                      <span>{t.name}</span>
                      
                      {/* Theme Colors bubbles preview */}
                      <div className="flex gap-1 items-center">
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: t.accent }}
                        />
                        <span
                          className="w-3 h-3 rounded-full border border-white/20 -ml-1"
                          style={{ backgroundColor: t.primary }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Controls;
