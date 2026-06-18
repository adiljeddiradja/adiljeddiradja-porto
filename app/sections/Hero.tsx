"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Hero3D from "../components/Hero3D";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end pt-20 pb-8 md:pb-12 px-6 md:px-10 bg-background"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
          {/* Left content */}
          <div className="lg:col-span-7">
            {/* Top label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-foreground" />
              <span className="font-sans text-[10px] md:text-xs font-bold uppercase tracking-widest text-foreground">
                Adil Jeddi Radja
              </span>
              <span className="w-2 h-2 rounded-full bg-panel-blue" />
            </motion.div>

            {/* Giant headline - tighter */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-[clamp(3rem,12vw,11rem)] leading-[0.82] font-black tracking-tighter text-foreground"
            >
              ORIGINAL
              <br />
              <span className="relative inline-block">
                <span className="text-glitch" data-text="NICE">
                  NICE
                </span>
              </span>
              <br />
              CODE
            </motion.h1>

            {/* Scroll indicator */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              onClick={scrollToProjects}
              className="group mt-6 flex items-center gap-2 text-muted hover:text-foreground transition-colors duration-300"
            >
              <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest">
                Scroll to explore
              </span>
            </motion.button>
          </div>

          {/* Right content */}
          <div className="lg:col-span-5 lg:pb-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-5"
            >
              <p className="font-sans text-sm leading-relaxed text-muted max-w-md">
                I write backend-first code that ships and lasts. Full-stack
                developer comfortable with C#, JavaScript, and Java.
              </p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                onClick={scrollToProjects}
                className="group flex items-center gap-2 px-5 py-3 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-widest border-2 border-border hover:bg-panel-blue hover:text-white hover:border-panel-blue transition-all duration-300"
              >
                View My Work
                <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform duration-300" />
              </motion.button>

              {/* Meta info */}
              <div className="flex items-center gap-6 pt-2">
                <div>
                  <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-muted block">
                    Based in
                  </span>
                  <span className="font-sans text-xs font-bold text-foreground">
                    Indonesia
                  </span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div>
                  <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-muted block">
                    Status
                  </span>
                  <span className="font-sans text-xs font-bold text-foreground flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Available
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3D Showreel box - shorter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 relative w-full aspect-[16/9] md:aspect-[21/8] border-2 border-border bg-black overflow-hidden anime-shadow"
        >
          <Hero3D />
          <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-white/70">
              Live 3D
            </span>
          </div>
          <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4">
            <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-white/30">
              Three.js
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
