import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copy } from '../data/portfolio';
import { scrollToSection } from '../lib/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { lang } = useLanguage();
  const t = copy[lang].about;
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const leadWords = t.headlineStart.trim().split(' ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.reveal-word');
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.2, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#06070A] text-white py-28 md:py-36 overflow-x-clip"
    >
      {/* Subtle Top Ambient Transition Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] bg-[#3B82F6]/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Big Editorial Headline with GSAP Scrubbed Word Illumination */}
        <h2
          ref={headlineRef}
          className="max-w-3xl text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-[-0.03em] text-white"
        >
          {leadWords.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="reveal-word inline-block mr-[0.26em] will-change-transform"
            >
              {word}
            </span>
          ))}
          <span className="reveal-word inline-block text-accent-italic font-semibold pr-1 will-change-transform">
            {t.headlineAccent}
          </span>
        </h2>

        {/* Two-Column Content */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Bio + Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-[#9CA3AF] text-[15px] md:text-base leading-[1.7]">
              {t.p1}
            </p>
            <p className="text-[#9CA3AF] text-[15px] md:text-base leading-[1.7]">
              {t.p2}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>{t.viewProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 bg-transparent text-white border border-white/20 rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>{t.contactMe}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Key-Value Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#0C0E13] border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <dl className="divide-y divide-white/[0.07]">
                {t.meta.map((row, index) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                    className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <dt className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-white text-right flex items-center gap-2">
                      {'active' in row && row.active && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      <span>{row.value}</span>
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
