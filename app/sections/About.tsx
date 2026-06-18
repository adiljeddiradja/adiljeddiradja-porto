"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skills = [
  { name: "C#", category: "Lang" },
  { name: "JavaScript", category: "Lang" },
  { name: "Java", category: "Lang" },
  { name: "Spring Boot", category: "Back" },
  { name: ".NET", category: "Back" },
  { name: "React", category: "Front" },
  { name: "React Native", category: "Mobile" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-16 md:py-24 px-6 md:px-10 bg-background"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left: pull quote - more compact */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-6 h-px bg-foreground" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-foreground">
                About
              </span>
            </motion.div>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-[6rem] font-black leading-[0.85] tracking-tighter">
              CLEAN
              <br />
              PRACTICAL
              <br />
              <span className="text-panel-blue">RELIABLE</span>
            </h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:flex items-center gap-3 mt-6"
            >
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-muted">
                Since 2023
              </span>
              <span className="w-2 h-2 rounded-full bg-panel-blue" />
            </motion.div>
          </div>

          {/* Right: body + image */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-sans text-base md:text-lg leading-relaxed"
            >
              I am a full-stack developer who spends most of my time on APIs,
              databases, and backend systems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-sm leading-relaxed mt-4 text-muted"
            >
              I care more about code that works in production than buzzwords or
              perfect slides.
            </motion.p>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-muted block mb-3">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="group px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:bg-foreground hover:text-background transition-all duration-300 cursor-default"
                  >
                    {skill.name}
                    <span className="ml-1.5 text-[8px] opacity-40 group-hover:opacity-80 transition-opacity">
                      {skill.category}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Profile image - smaller */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative mt-8 aspect-square w-full max-w-[280px] border-2 border-border anime-shadow-sm overflow-hidden hover:anime-shadow-hover transition-shadow duration-300"
            >
              <Image
                src="/images/profile.png"
                alt="Adil Jeddi Radja"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-foreground/85 backdrop-blur-sm px-3 py-2">
                <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-white">
                  Adil Jeddi Radja
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
