"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t-2 border-border">
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 md:py-10 border-b-2 border-border">
          <div>
            <a
              href="#hero"
              className="font-serif text-xl md:text-2xl font-black tracking-tight hover:text-panel-blue transition-colors duration-300"
            >
              Adil<span className="text-panel-blue">.</span>
            </a>
            <p className="font-sans text-xs leading-relaxed mt-2 max-w-xs text-muted">
              Full-stack developer building web platforms, APIs, and mobile apps.
            </p>
          </div>

          <div className="md:text-center">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest mb-2">
              Navigation
            </h3>
            <nav className="flex flex-col gap-1">
              <a
                href="#hero"
                className="font-sans text-xs font-medium hover:text-panel-blue transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="#projects"
                className="font-sans text-xs font-medium hover:text-panel-blue transition-colors duration-300"
              >
                Work
              </a>
              <a
                href="#about"
                className="font-sans text-xs font-medium hover:text-panel-blue transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#contact"
                className="font-sans text-xs font-medium hover:text-panel-blue transition-colors duration-300"
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="md:text-right">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest mb-2">
              Connect
            </h3>
            <div className="flex md:justify-end gap-2">
              <a
                href="https://github.com/adiljeddiradja"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:bg-panel-blue hover:text-white hover:border-panel-blue hover:hard-shadow-hover transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/adil-jeddi-radja-3a6093298/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:bg-panel-blue hover:text-white hover:border-panel-blue hover:hard-shadow-hover transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="mailto:adiljeddiradja@gmail.com"
                className="p-1.5 border border-border bg-white hard-shadow-sm hover:-translate-y-0.5 hover:bg-panel-blue hover:text-white hover:border-panel-blue hover:hard-shadow-hover transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-2 py-4">
          <p className="font-sans text-[10px] font-medium uppercase tracking-widest text-muted">
            © {currentYear} Adil Jeddi Radja
          </p>
          <p className="font-sans text-[10px] font-medium uppercase tracking-widest text-muted">
            Built with Next.js + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
