import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Preloader({ loading, setLoading }) {
  useEffect(() => {
    // Simular tiempo de carga mínimo para apreciar el preloader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: "-100vh",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050507] text-white select-none"
        >
          {/* Subtle glowing grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>
          
          <div className="overflow-hidden flex flex-col items-center gap-4 px-6 text-center">
            {/* Primary Name reveal */}
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: { duration: 0.8, ease: "easeOut" } 
              }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight"
            >
              <span className="bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent">
                LEYDI DURÁN
              </span>
            </motion.h1>

            {/* Subtitle separator line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: "80px", 
                opacity: 1,
                transition: { delay: 0.4, duration: 0.6, ease: "easeInOut" } 
              }}
              className="h-[2px] bg-accent"
            ></motion.div>

            {/* Portfolio reveal */}
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 0.6,
                transition: { delay: 0.6, duration: 0.8, ease: "easeOut" } 
              }}
              className="text-xs md:text-sm uppercase tracking-[0.3em] font-light text-gray-400"
            >
              Portfolio &copy; {new Date().getFullYear()}
            </motion.p>
          </div>

          {/* Animated loading circle */}
          <div className="absolute bottom-16 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-6 h-6 border-[2px] border-gray-800 border-t-accent rounded-full"
            ></motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
