import { motion } from "framer-motion";

// SVG Icons for tech skills (designed beautifully)
const techIcons = {
  "JavaScript (Node.js, Express.js)": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500"><path d="M3 3h18v18H3z"/><path d="M16 8h-4v8h4"/><path d="M12 12h3"/><path d="M8 12c0 2.2 1.8 4 4 4"/></svg>
  ),
  "React": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><circle cx="12" cy="12" r="2"/><path d="M12 2v20"/><path d="M17 5 7 19"/><path d="M19 9 5 15"/><path d="M22 12H2"/><path d="M19 15 5 9"/><path d="M17 19 7 5"/></svg>
  ),
  "Java (Spring Boot)": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>
  ),
  "MySQL": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M3 15V9c0-2.2 4-4 9-4s9 1.8 9 4v6c0 2.2-4 4-9 4s-9-1.8-9-4Z"/><path d="M3 9c0 2.2 4 4 9 4s9-1.8 9-4"/><path d="M21 15c0 2.2-4 4-9 4s-9-1.8-9-4"/></svg>
  ),
  "PostgreSQL": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
  ),
  "SQL": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18l-7-4-7 4Z"/></svg>
  ),
  "Power BI": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-600"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
  ),
  "Docker": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><path d="M22 12.5a2.5 2.5 0 0 1-2.5 2.5H4A2 2 0 0 1 2 13V8c0-1.1.9-2 2-2h15.5A2.5 2.5 0 0 1 22 8.5v4Z"/><path d="M6 10h2M12 10h2"/></svg>
  ),
  "Railway": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
  ),
  "Netlify": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  ),
  "Git": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 15V9a4 4 0 0 0-4-4H9"/><path d="M6 9v6"/></svg>
  ),
  "Postman": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-400"><path d="M12 2L2 22h20L12 2zM12 18v-4M12 11h.01"/></svg>
  ),
  "Figma": (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-3.5 3.5h0A3.5 3.5 0 0 1 5 19.5z"/></svg>
  ),
};

const skillGroups = [
  {
    categoryKey: "languages",
    skills: ["JavaScript (Node.js, Express.js)", "React", "Java (Spring Boot)"],
  },
  {
    categoryKey: "databases",
    skills: ["MySQL", "PostgreSQL", "SQL", "Power BI"],
  },
  {
    categoryKey: "devops",
    skills: ["Docker", "Railway", "Netlify"],
  },
  {
    categoryKey: "tools",
    skills: ["Git", "Postman", "Figma"],
  },
];

// Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 15 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 },
  },
};

const bubbleVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 10 },
  },
};

function Skills({ id, t }) {
  return (
    <section id={id} className="relative py-24 md:py-32 overflow-hidden border-t border-border-color/10 bg-background/30">
      {/* Dynamic Glowing Blob */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col gap-16"
        >
          {/* Section Title */}
          <div className="text-center">
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent inline-block"
            >
              {t.title}
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="h-1 w-24 bg-accent mx-auto rounded-full"
            ></motion.div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Side: Technical Skills categorized Grid */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <motion.h3
                variants={itemVariants}
                className="text-2xl font-bold tracking-wide text-primary flex items-center gap-2 border-b border-border-color/20 pb-3"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-accent">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                {t.technicalTitle}
              </motion.h3>

              <div className="flex flex-col gap-8">
                {skillGroups.map((group) => (
                  <div key={group.categoryKey} className="flex flex-col gap-3">
                    {/* Category Label */}
                    <span className="text-xs uppercase font-extrabold tracking-widest text-text-muted">
                      {t.categories[group.categoryKey]}
                    </span>

                    {/* Skill Cards Grid */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      {group.skills.map((skill) => (
                        <motion.div
                          key={skill}
                          variants={itemVariants}
                          whileHover={{ scale: 1.03, borderColor: "var(--accent)" }}
                          className="glass-panel p-4 rounded-xl border-white/5 shadow-md flex items-center gap-3 transition-colors duration-300 group select-none"
                        >
                          <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent/10 group-hover:border-accent/30 transition-colors duration-300">
                            {techIcons[skill] || (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                              </svg>
                            )}
                          </div>
                          <span className="text-sm font-semibold text-text-main group-hover:text-accent transition-colors duration-300">
                            {skill}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Soft Skills floating interactive bubble panel */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <motion.h3
                variants={itemVariants}
                className="text-2xl font-bold tracking-wide text-primary flex items-center gap-2 border-b border-border-color/20 pb-3"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-accent">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {t.softTitle}
              </motion.h3>

              {/* Dynamic glass box enclosing floating soft skills bubbles */}
              <motion.div
                variants={itemVariants}
                className="glass-panel p-8 rounded-3xl border-white/5 min-h-[380px] flex flex-wrap items-center justify-center gap-3 relative overflow-hidden"
              >
                {/* Visual decorative background element */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-50 pointer-events-none"></div>

                {t.softSkills.map((skill, index) => {
                  // Generate custom mild float animations per bubble for organic UI
                  const floatY = [0, -6 - (index % 3) * 3, 0];
                  
                  return (
                    <motion.div
                      key={skill}
                      variants={bubbleVariants}
                      animate={{
                        y: floatY,
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3 + (index % 3) * 0.8,
                        ease: "easeInOut",
                      }}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "var(--accent)",
                        color: "#0b0b0d",
                        borderColor: "transparent",
                        boxShadow: "0 10px 25px -5px rgba(229,193,88,0.4)",
                      }}
                      className="glass-panel px-4 py-2.5 rounded-full border-white/10 hover:border-accent text-sm font-semibold text-text-main shadow-md transition-all duration-300 cursor-default select-none flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
                      {skill}
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
