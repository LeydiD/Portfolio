import { useState, useEffect } from "react";
import { portfolioData } from "./data/portfolioData";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Controls from "./components/Controls";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("leydi-portfolio-lang");
    return saved || "es";
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("leydi-portfolio-theme");
    return saved || "obsidian";
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem("leydi-portfolio-lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("leydi-portfolio-theme", theme);
  }, [theme]);

  // Obtener la información del idioma seleccionado
  const t = portfolioData[lang];

  return (
    <div className={`theme-${theme} min-h-screen bg-background text-text-main relative selection:bg-accent selection:text-background`}>
      {/* Preloader */}
      <Preloader loading={loading} setLoading={setLoading} />

      {!loading && (
        <>
          {/* Custom Interactive Cursor */}
          <CustomCursor />

          {/* Configuration Controls (ES/EN and Theme Picker) */}
          <Controls lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />

          {/* Fullscreen Overlay Navigation Menu */}
          <Navbar lang={lang} />

          {/* Main Layout Sections */}
          <main className="w-full">
            {/* Hero Section */}
            <Hero id="hero" t={t.hero} lang={lang} />

            {/* About & Timeline Section */}
            <About id="about" t={t.about} />

            {/* Technical & Soft Skills Section */}
            <Skills id="skills" t={t.skills} />

            {/* Projects Portfolio Section */}
            <Projects id="projects" t={t.projects} />

            {/* Clickable Certificates Section */}
            <Certificates id="certificates" t={t.certificates} />

            {/* Modern Contact Form Section */}
            <Contact id="contact" t={t.contact} />
          </main>

          {/* Minimalist Premium Footer */}
          <footer className="w-full py-8 text-center text-xs tracking-widest text-text-muted border-t border-border-color/10 bg-background/50 backdrop-blur-md relative z-10">
            <p>&copy; {new Date().getFullYear()} Leydi Durán. {lang === "es" ? "Todos los derechos reservados." : "All rights reserved."}</p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
