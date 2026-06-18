"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    exit: {
      y: "-100%",
      transition: { duration: 0.6, ease: "circInOut" },
    },
  } as const;

  const letterVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "circInOut" },
    },
  } as const;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          variants={containerVariants}
          exit="exit"
          className="fixed inset-0 z-[9999] bg-foreground flex items-center justify-center overflow-hidden"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="flex overflow-hidden">
              {["A", "D", "I", "L"].map((letter, index) => (
                <motion.span
                  key={letter}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.2 + index * 0.08 }}
                  className="font-serif text-6xl md:text-8xl font-black text-background leading-none"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest text-background/60"
            >
              Full-stack Developer
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
