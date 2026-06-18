"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  bg: string;
  text: string;
  numberPosition: "left" | "right";
  layout: "image-left" | "image-right";
}

const projects: Project[] = [
  {
    id: 1,
    title: "RONSOX",
    subtitle: "Waste Bank",
    category: "Mobile App",
    description: "Scheduling pickups and tracking recycling rewards.",
    image: "/images/project-ronsox.jpg",
    tech: ["React Native", "Firebase"],
    github: "https://github.com/adiljeddiradja/Ronsox-WasteBank-MobileApp",
    bg: "bg-panel-mint",
    text: "text-foreground",
    numberPosition: "left",
    layout: "image-left",
  },
  {
    id: 2,
    title: "ENIGMA",
    subtitle: "Shop",
    category: "Web App",
    description: "E-commerce with catalog, cart, and payment.",
    image: "/images/project-enigma.jpg",
    tech: ["React", "Spring Boot"],
    github: "https://github.com/adiljeddiradja/Enigma-Shop-React",
    bg: "bg-panel-blue",
    text: "text-white",
    numberPosition: "right",
    layout: "image-right",
  },
  {
    id: 3,
    title: "WARUNG",
    subtitle: "Makan",
    category: "Web App",
    description: "Food ordering with menu and order tracking.",
    image: "/images/project-warung.jpg",
    tech: ["React", "PostgreSQL"],
    github: "https://github.com/adiljeddiradja/Warung-Makan---React.Js",
    bg: "bg-panel-pink",
    text: "text-white",
    numberPosition: "left",
    layout: "image-left",
  },
  {
    id: 4,
    title: "TODO",
    subtitle: "List API",
    category: "Backend API",
    description: "RESTful task management with auth and CRUD.",
    image: "/images/project-todoapi.jpg",
    tech: ["Spring Boot", "MySQL"],
    github: "https://github.com/adiljeddiradja/Todolist",
    bg: "bg-panel-mint",
    text: "text-foreground",
    numberPosition: "right",
    layout: "image-right",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative">
      {/* Section header - compact */}
      <div className="bg-background px-6 md:px-10 py-8 md:py-10 border-t-2 border-border">
        <div className="max-w-[1600px] mx-auto w-full flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3"
          >
            <span className="w-6 h-px bg-foreground" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">
              Selected Work
            </span>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-sans text-[10px] font-bold uppercase tracking-widest text-muted"
          >
            04 Projects
          </motion.span>
        </div>
      </div>

      {/* Project panels - compact */}
      {projects.map((project, index) => (
        <motion.a
          key={project.id}
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className={`relative block w-full ${project.bg} ${project.text} border-b-2 border-border overflow-hidden group`}
        >
          {/* Giant outline number - smaller */}
          <div
            className={`absolute top-1 ${
              project.numberPosition === "left" ? "left-1 md:left-4" : "right-1 md:right-4"
            } font-serif text-[5rem] md:text-[8rem] lg:text-[10rem] leading-none font-black outline-number select-none pointer-events-none`}
          >
            {String(project.id).padStart(2, "0")}
          </div>

          <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-10 py-10 md:py-14">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-end ${
                project.layout === "image-right" ? "md:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className={`relative aspect-[4/3] w-full max-w-sm border-2 border-current overflow-hidden anime-shadow-sm ${
                  project.layout === "image-right" ? "md:col-start-2" : ""
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>

              {/* Text */}
              <div
                className={`flex flex-col justify-end ${
                  project.layout === "image-right"
                    ? "md:col-start-1 md:text-left"
                    : "md:text-right md:items-end"
                }`}
              >
                <span className="inline-block self-start font-sans text-[9px] font-bold uppercase tracking-[0.2em] opacity-70 mb-2 px-2 py-0.5 border border-current">
                  {project.category}
                </span>
                <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl font-black leading-[0.9] mb-3">
                  {project.title}
                  <br />
                  <span className="opacity-50">{project.subtitle}</span>
                </h3>
                <p className="font-sans text-xs md:text-sm leading-relaxed max-w-sm mb-4 opacity-80">
                  {project.description}
                </p>

                <div
                  className={`flex flex-wrap gap-1.5 mb-6 ${
                    project.layout === "image-right" ? "" : "md:justify-end"
                  }`}
                >
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider border border-current bg-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 px-4 py-2 border-2 border-current font-sans text-[10px] font-bold uppercase tracking-widest group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-300 ${
                    project.layout === "image-right" ? "" : "md:flex-row-reverse"
                  }`}
                >
                  <span>View</span>
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.a>
      ))}
    </section>
  );
}
