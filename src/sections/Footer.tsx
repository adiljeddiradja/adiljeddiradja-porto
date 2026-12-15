import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copy, profileData } from '../data/portfolio';
import { scrollToSection } from '../lib/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { lang } = useLanguage();
  const t = copy[lang].footer;
  const nav = copy[lang].nav;
  const year = new Date().getFullYear();

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 18, opacity: 0.3 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: 'top 98%',
              end: 'bottom bottom',
              scrub: 0.8,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const menuLinks = [
    { label: nav.home, id: 'hero' },
    { label: nav.about, id: 'about' },
    { label: nav.skills, id: 'skills' },
    { label: nav.projects, id: 'projects' },
    { label: nav.gallery, id: 'gallery' },
    { label: nav.experience, id: 'experience' },
  ];

  const socialLinks = [
    { label: 'GitHub', href: profileData.github },
    { label: 'LinkedIn', href: profileData.linkedin },
    { label: 'Email', href: `mailto:${profileData.email}` },
  ];

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative bg-[#06070A] text-white pt-16 md:pt-24 overflow-x-clip border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Top CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[1.06] text-white">
            {t.ctaLine1}
            <br />
            <span className="text-accent-italic font-semibold pr-1">
              {t.ctaLine2}
            </span>
          </h2>

          <p className="mt-5 text-[#9CA3AF] text-sm sm:text-base max-w-md leading-relaxed">
            {t.subtitle}
          </p>

          {/* CTA Pill Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.a
              href={`mailto:${profileData.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-white text-[#0A0A0A] rounded-full pl-5 pr-2 py-2 text-sm font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>{profileData.email}</span>
              <span className="w-7 h-7 rounded-full bg-[#0F1115] text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => scrollToSection('hero')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-white/20 text-white rounded-full px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>{t.backToTop}</span>
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* 3-Column Links Row */}
        <div className="mt-20 pt-12 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* MENU */}
          <div>
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#6B7280] mb-4">
              {t.menuHeading}
            </h3>
            <ul className="space-y-2.5">
              {menuLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#6B7280] mb-4">
              {t.socialHeading}
            </h3>
            <ul className="space-y-2.5">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#6B7280] mb-4">
              {t.contactHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {profileData.email}
                </a>
              </li>
              <li>{profileData.location}</li>
              <li className="flex items-center gap-2 pt-0.5 text-white/90">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{t.openStatus}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
          <p>
            © {year} {profileData.fullName.toUpperCase()} — {t.rights}
          </p>
          <p>{t.builtWith}</p>
        </div>
      </div>

      {/* Giant Metallic Bottom Wordmark with GSAP Scroll Parallax */}
      <div className="w-full mt-8 sm:mt-10 px-2 pb-2 overflow-x-clip select-none pointer-events-none">
        <p
          ref={wordmarkRef}
          className="text-[15.5vw] font-extrabold leading-[0.9] tracking-[-0.045em] text-center uppercase whitespace-nowrap bg-gradient-to-b from-white via-white/80 to-white/15 bg-clip-text text-transparent will-change-transform"
        >
          {profileData.footerWord}
        </p>
      </div>
    </footer>
  );
}
