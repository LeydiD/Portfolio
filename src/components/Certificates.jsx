import { motion } from "framer-motion";

const issuerMeta = {
  oracle: {
    label: "Oracle Next Education & Alura",
    color: "#FF6B35",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
  cisco: {
    label: "Cisco Networking Academy",
    color: "#1BA0D7",
    icon: (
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
        <path d="M2 10v4M6 6v12M10 3v18M14 3v18M18 6v12M22 10v4" />
      </svg>
    ),
  },
  aws: {
    label: "Amazon Web Services",
    color: "#FF9900",
    icon: (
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
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 16 },
  },
};

function IssuerGroup({ issuerKey, certs, cta }) {
  const meta = issuerMeta[issuerKey];
  return (
    <motion.div variants={itemVariants} className="flex flex-col gap-4">
      {/* Issuer divider */}
      <div className="flex items-center gap-3">
        <span style={{ color: meta.color }} className="shrink-0">
          {meta.icon}
        </span>
        <span className="text-[11px] font-bold uppercase tracking-widest text-text-muted whitespace-nowrap font-mono">
          {meta.label}
        </span>
        <div className="flex-1 h-px bg-border-color/10" />
      </div>

      {/* Cards grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {certs.map((cert) => (
          <motion.a
            key={cert.name}
            href={cert.link}
            target="_blank"
            rel="noreferrer"
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="glass-panel rounded-2xl border border-white/5 p-6 flex flex-col justify-between gap-4 group hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex flex-col gap-1 relative z-10">
              <h3 className="text-base font-bold text-primary leading-snug group-hover:text-accent transition-colors duration-300">
                {cert.name}
              </h3>
              {cert.hours && (
                <span className="text-xs text-text-muted font-mono">
                  {cert.hours}
                </span>
              )}
            </div>

            <div className="flex items-center justify-end border-t border-border-color/10 pt-4 relative z-10">
              <span className="text-xs font-bold text-text-muted group-hover:text-accent transition-colors duration-300 flex items-center gap-1.5">
                {cta}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

function Certificates({ id, t }) {
  return (
    <section
      id={id}
      className="relative py-24 md:py-32 overflow-hidden border-t border-border-color/10 bg-background/30"
    >
      <div className="absolute top-[20%] right-[-5%] w-[340px] h-[340px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col gap-16"
        >
          {/* Header */}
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
            />
          </div>

          {/* Groups */}
          <div className="flex flex-col gap-10">
            <IssuerGroup
              issuerKey="oracle"
              certs={t.groups.oracle}
              cta={t.cta}
            />
            <IssuerGroup issuerKey="cisco" certs={t.groups.cisco} cta={t.cta} />
            <IssuerGroup issuerKey="aws" certs={t.groups.aws} cta={t.cta} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Certificates;
