import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function About({ id, t }) {
  const [activeTab, setActiveTab] = useState("experience");

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const timelineVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const timelineCardVariants = {
    hidden: { opacity: 0, x: activeTab === "experience" ? -30 : 30 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id={id} className="relative py-24 md:py-32 overflow-hidden border-t border-border-color/10">
      {/* Decorative Blur Background Grid */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-16"
        >
          {/* Header Title */}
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

          {/* Description Text */}
          <motion.p
            variants={itemVariants}
            className="text-text-muted text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto"
          >
            {t.description}
          </motion.p>

          {/* Timeline Panel Selector Tabs */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab("experience")}
              className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 relative overflow-hidden ${
                activeTab === "experience"
                  ? "text-[#0b0b0d] bg-accent"
                  : "text-text-main hover:bg-white/5 border border-border-color"
              }`}
            >
              {t.tabs.experience}
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 relative overflow-hidden ${
                activeTab === "education"
                  ? "text-[#0b0b0d] bg-accent"
                  : "text-text-main hover:bg-white/5 border border-border-color"
              }`}
            >
              {t.tabs.education}
            </button>
          </motion.div>

          {/* Interactive Timeline Display */}
          <motion.div
            variants={timelineVariants}
            className="relative max-w-3xl mx-auto w-full"
          >
            {/* Vertical timeline backbone line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-border-color/30"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={timelineVariants}
                className="flex flex-col gap-12 w-full"
              >
                {activeTab === "experience" &&
                  t.experience.map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={timelineCardVariants}
                      className={`relative flex flex-col md:flex-row w-full ${
                        idx % 2 === 0 ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      {/* Timeline Central Dot */}
                      <div className="absolute left-4 md:left-1/2 transform -translate-x-[7px] md:-translate-x-1.5 w-3.5 h-3.5 bg-[#0b0b0d] border-[3px] border-accent rounded-full z-10"></div>

                      <div className={`pl-10 md:pl-0 w-full md:w-[45%] ${idx % 2 === 0 ? "" : "md:text-right"}`}>
                        <div className="glass-panel p-6 rounded-2xl border-white/5 hover:border-accent/30 transition-all duration-300 shadow-xl group">
                          {/* Period Badge */}
                          <div className={`text-accent font-mono text-xs font-semibold mb-2 uppercase tracking-wider ${idx % 2 === 0 ? "" : "md:text-right"}`}>
                            {item.period}
                          </div>
                          
                          {/* Role Title */}
                          <h4 className="text-lg md:text-xl font-bold text-primary group-hover:text-accent transition-colors mb-1">
                            {item.role}
                          </h4>
                          
                          {/* Company / Institution */}
                          <div className="text-sm font-medium text-text-muted mb-1">
                            {item.company}
                          </div>
                          
                          {/* Location */}
                          <div className="text-xs text-text-muted/65 italic mb-4">
                            {item.location}
                          </div>

                          {/* Achievements details */}
                          <ul className={`text-sm text-text-muted leading-relaxed space-y-2 list-none ${idx % 2 === 0 ? "text-left" : "md:text-right"}`}>
                            {item.details.map((detail, dIdx) => (
                              <li key={dIdx} className="flex gap-2 items-start justify-start md:justify-items-end">
                                <span className={`text-accent font-bold ${idx % 2 === 0 ? "order-first" : "md:order-last"}`}>•</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                {activeTab === "education" &&
                  t.education.map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={timelineCardVariants}
                      className={`relative flex flex-col md:flex-row w-full ${
                        idx % 2 === 0 ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      {/* Timeline Central Dot */}
                      <div className="absolute left-4 md:left-1/2 transform -translate-x-[7px] md:-translate-x-1.5 w-3.5 h-3.5 bg-[#0b0b0d] border-[3px] border-accent rounded-full z-10"></div>

                      <div className={`pl-10 md:pl-0 w-full md:w-[45%] ${idx % 2 === 0 ? "" : "md:text-right"}`}>
                        <div className="glass-panel p-6 rounded-2xl border-white/5 hover:border-accent/30 transition-all duration-300 shadow-xl group">
                          {/* Period Badge */}
                          <div className="text-accent font-mono text-xs font-semibold mb-2 uppercase tracking-wider">
                            {item.period}
                          </div>

                          {/* Degree Title */}
                          <h4 className="text-lg md:text-xl font-bold text-primary group-hover:text-accent transition-colors mb-1">
                            {item.degree}
                          </h4>

                          {/* Institution */}
                          <div className="text-sm font-medium text-text-muted mb-1">
                            {item.institution}
                          </div>

                          {/* Location */}
                          <div className="text-xs text-text-muted/65 italic mb-4">
                            {item.location}
                          </div>

                          {/* Description details */}
                          <p className="text-sm text-text-muted leading-relaxed">
                            {item.details}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
