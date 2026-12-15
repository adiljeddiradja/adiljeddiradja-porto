import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copy, profileData, projectsData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const { lang } = useLanguage();
  const t = copy[lang].projects;

  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current;
      const pinSection = pinSectionRef.current;
      if (!track || !pinSection) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - pinSection.clientWidth + 48);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinSection,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              projectsData.length - 1,
              Math.floor(self.progress * projectsData.length)
            );
            setActiveIndex(nextIdx);
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      className="relative bg-[#F7F8FA] text-[#0A0A0A] pt-10 pb-16 lg:py-0 overflow-x-clip"
    >
      {/* Compact Pinned Viewport on Desktop so 100% of cards fit even on 560px-tall laptop windows */}
      <div
        ref={pinSectionRef}
        className="lg:h-screen lg:min-h-[540px] lg:flex lg:flex-col lg:justify-center lg:pt-20 lg:pb-6"
      >
        {/* Header Row */}
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-8 lg:px-10 mb-6 lg:mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-[#0A0A0A] leading-tight"
            >
              {t.titleStart}
              <span className="text-accent-italic-light font-semibold pr-1">
                {t.titleAccent}
              </span>
            </motion.h2>

            {/* Desktop Pinned Scrub Progress Indicator */}
            <div className="hidden lg:flex items-center gap-3.5 mt-2">
              <span className="font-mono-label text-[11px] text-[#6B7280] tracking-widest">
                {String(activeIndex + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
              </span>
              <div className="w-36 h-[3px] rounded-full bg-black/10 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
              <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                Scroll to explore
              </span>
            </div>
          </div>

          <motion.a
            href={profileData.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 self-start sm:self-auto bg-[#0F1115] text-white rounded-full pl-5 pr-2 py-2 text-xs sm:text-sm font-medium shadow-[0_8px_24px_rgba(0,0,0,0.14)] hover:bg-[#1E222B] transition-colors"
          >
            <span>{t.viewAll}</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </motion.a>
        </div>

        {/* Horizontal Scrubbed Track on Desktop, Responsive 1-2 Col Grid on Mobile/Tablet */}
        <div
          ref={trackRef}
          className="px-6 sm:px-8 lg:px-10 py-2 grid grid-cols-1 md:grid-cols-2 gap-6 lg:flex lg:flex-nowrap lg:gap-6 lg:w-max will-change-transform"
        >
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.25) }}
              className="group bg-white rounded-[22px] p-3 border border-black/[0.05] shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col lg:w-[400px] xl:w-[440px] lg:shrink-0"
            >
              {/* Image Container — Viewport-height capped so card never overflows vertically */}
              <a
                href={project.demo || project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[16/9] lg:aspect-auto lg:h-[34vh] lg:max-h-[225px] lg:min-h-[155px] w-full rounded-[16px] overflow-hidden bg-[#ECEEF2] block"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </a>

              {/* Card Body */}
              <div className="pt-3.5 px-1.5 pb-1 flex-1 flex flex-col justify-between">
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium text-[#374151] bg-[#F3F4F6] border border-black/[0.05]">
                    {project.category}
                  </span>
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-medium text-[#6B7280] bg-white border border-black/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Title + Description + Action Buttons */}
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#0A0A0A] leading-snug tracking-[-0.015em] group-hover:text-[#2563EB] transition-colors truncate">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B7280] line-clamp-2 leading-relaxed">
                      {project.subtitle[lang]}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.demo && project.github !== project.demo && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="w-8 h-8 rounded-full border border-black/10 bg-[#F9FAFB] text-[#0A0A0A] flex items-center justify-center hover:bg-[#0F1115] hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.demo || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="w-9 h-9 rounded-full bg-[#0F1115] text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#3B82F6] group-hover:scale-105"
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Desktop End-of-Track GitHub CTA Card */}
          <a
            href={profileData.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex lg:w-[280px] lg:shrink-0 rounded-[22px] bg-[#0F1115] text-white p-6 flex-col justify-between group hover:bg-[#161922] transition-colors shadow-[0_12px_40px_rgba(0,0,0,0.14)]"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#3B82F6] transition-colors">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-white/50">
                GITHUB ARCHIVE
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug">
                {t.viewAll}
              </h3>
              <p className="mt-1.5 text-xs text-white/65 leading-relaxed">
                Explore 25+ repositories across Rust, TypeScript, React, Kotlin, and Spring Boot.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] group-hover:translate-x-1 transition-transform">
                <span>github.com/adiljeddiradja</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
