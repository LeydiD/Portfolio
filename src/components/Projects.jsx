import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Projects({ id, t }) {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  // Filter projects by category
  const filteredList = t.list.filter((project) => {
    if (filter === "all") return true;
    return project.category === filter;
  });

  // Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 85, damping: 15 },
    },
  };

  return (
    <section
      id={id}
      className="relative py-24 md:py-32 border-t border-border-color/10"
    >
      {/* Dynamic Ambient Blur Backdrop */}
      <div className="absolute bottom-[10%] right-[-5%] w-[380px] h-[380px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col gap-12"
        >
          {/* Section Header */}
          <div className="text-center">
            <motion.h2
              variants={cardVariants}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent inline-block"
            >
              {t.title}
            </motion.h2>
            <motion.div
              variants={cardVariants}
              className="h-1 w-24 bg-accent mx-auto rounded-full"
            ></motion.div>
          </div>

          {/* Category Filters Tab Swapping */}
          <motion.div
            variants={cardVariants}
            className="flex flex-wrap justify-center gap-3"
          >
            {[
              { id: "all", label: t.all },
              { id: "fullstack", label: t.fullstack },
              { id: "backend", label: t.backend },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-300 ${
                  filter === tab.id
                    ? "text-[#0b0b0d] bg-accent"
                    : "text-text-main hover:bg-white/5 border border-border-color"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Projects Card Grid */}
          <motion.div
            layout
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full"
          >
            <AnimatePresence mode="popLayout">
              {filteredList.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  whileHover={{ y: -6, borderColor: "var(--accent)" }}
                  className="glass-panel rounded-2xl border-white/5 p-6 shadow-xl flex flex-col justify-between h-[300px] group transition-all duration-300 cursor-pointer relative overflow-hidden"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div>
                    {/* Category Label */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent font-mono">
                        {project.category === "fullstack"
                          ? "Full Stack"
                          : "Backend Architecture"}
                      </span>
                    </div>

                    {/* Project Name */}
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 tracking-tight">
                      {project.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5 select-none">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="bg-white/5 border border-white/5 text-[10px] font-semibold text-text-muted px-2 py-0.5 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expand CTA footer */}
                    <div className="flex items-center justify-between border-t border-border-color/10 pt-4">
                      <span className="text-xs font-bold text-text-muted group-hover:text-accent transition-colors">
                        {project.category === "fullstack"
                          ? "Full Stack Repos"
                          : "Backend Repos"}
                      </span>
                      <span className="text-xs font-bold text-accent group-hover:translate-x-1 transition-transform flex items-center gap-1 select-none">
                        {t.githubBtn === "Ver Más en GitHub"
                          ? "Ver Detalles"
                          : "View Details"}{" "}
                        →
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Big GitHub Showcase Redirection */}
          <motion.div variants={cardVariants} className="text-center mt-6">
            <a
              href="https://github.com/LeydiD"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 rounded-xl font-bold text-sm glass-panel text-primary border border-border-color/30 hover:border-accent hover:text-accent hover:scale-[1.03] transition-all duration-300 inline-flex items-center gap-2 group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              {t.githubBtn}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Expanded Modal Details Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Ambient overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[#050507]/90 z-[100] backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            {/* Modal Container */}
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="glass-panel relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl p-8 border border-border-color shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full glass-panel hover:border-accent border-white/5 hover:text-accent transition-colors flex items-center justify-center font-bold text-sm"
                >
                  ✕
                </button>

                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-accent font-mono mb-2 block select-none">
                  {selectedProject.category === "fullstack"
                    ? "FULL STACK ARCHITECTURE"
                    : "BACKEND SYSTEM ARCHITECTURE"}
                </span>

                <h2 className="text-3xl font-extrabold text-primary mb-4 tracking-tight border-b border-border-color/10 pb-4">
                  {selectedProject.name}
                </h2>

                <h4 className="text-xs uppercase font-extrabold tracking-widest text-text-muted mb-2 select-none">
                  {t.title === "Proyectos" ? "Descripción" : "Description"}
                </h4>
                <p className="text-text-main leading-relaxed mb-6">
                  {selectedProject.desc}
                </p>

                <h4 className="text-xs uppercase font-extrabold tracking-widest text-text-muted mb-3 select-none">
                  {t.title === "Proyectos"
                    ? "Tecnologías Utilizadas"
                    : "Technologies Used"}
                </h4>
                <div className="flex flex-wrap gap-2 mb-8 select-none">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="glass-panel px-3 py-1.5 rounded-lg border-white/10 text-xs font-semibold text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Link Buttons Showcase (Featuring Split Front/Back/Demo/Figma) */}
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-text-muted mb-3 select-none">
                  {t.title === "Proyectos"
                    ? "Enlaces del Proyecto"
                    : "Project Links"}
                </h4>

                <div className="flex flex-wrap gap-3">
                  {/* 1. Frontend Repository Link */}
                  {selectedProject.githubFront && (
                    <a
                      href={selectedProject.githubFront}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent text-primary hover:text-accent font-semibold text-xs transition-all duration-300 flex items-center gap-2 shadow-md"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      </svg>
                      <span>Repo Frontend</span>
                    </a>
                  )}

                  {/* 2. Backend Repository Link */}
                  {selectedProject.githubBack && (
                    <a
                      href={selectedProject.githubBack}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent text-primary hover:text-accent font-semibold text-xs transition-all duration-300 flex items-center gap-2 shadow-md"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      </svg>
                      <span>Repo Backend</span>
                    </a>
                  )}

                  {/* 3. Live Demo Link */}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl bg-accent text-[#0b0b0d] hover:bg-accent/90 font-bold text-xs hover:scale-[1.03] transition-all duration-300 flex items-center gap-1.5 shadow-lg shadow-accent/15"
                    >
                      <span>{t.viewLive}</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  )}

                  {/* 4. Figma Design Mockups Link */}
                  {selectedProject.figma && (
                    <a
                      href={selectedProject.figma}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl border border-primary/20 hover:border-primary text-primary font-semibold text-xs hover:scale-[1.03] transition-all duration-300 flex items-center gap-1.5 shadow-md"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8.5 19a3.5 3.5 0 1 1 3.5-3.5V19H8.5zm0-7A3.5 3.5 0 1 1 12 8.5V12H8.5zm3.5 0h3.5a3.5 3.5 0 1 1-3.5 3.5V12zm0-7h3.5a3.5 3.5 0 1 1-3.5 3.5V5z" />
                      </svg>
                      <span>Diseño Figma</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
