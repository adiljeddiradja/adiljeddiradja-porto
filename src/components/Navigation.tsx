import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copy } from '../data/portfolio';
import { scrollToSection } from '../lib/smoothScroll';

const sectionIds = ['hero', 'about', 'skills', 'projects', 'gallery', 'experience'] as const;

export default function Navigation() {
  const { lang, setLang } = useLanguage();
  const t = copy[lang].nav;
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'hero', label: t.home },
    { id: 'about', label: t.about },
    { id: 'skills', label: t.skills },
    { id: 'projects', label: t.projects },
    { id: 'gallery', label: t.gallery },
    { id: 'experience', label: t.experience },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.4;
      let current: string = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Left Brand Monogram */}
        <motion.button
          type="button"
          onClick={() => scrollTo('hero')}
          aria-label="Back to top"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#0F1115] border border-white/15 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.2)] cursor-pointer shrink-0"
        >
          <svg viewBox="0 0 120 120" fill="none" className="w-5 h-5">
            <path
              d="M52 14H68L100 106H81L73 82H47L39 106H20L52 14ZM60 39L52 66H68L60 39Z"
              fill="#FFFFFF"
            />
          </svg>
        </motion.button>

        {/* Center Floating Pill Nav */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden md:flex items-center bg-[#111318]/95 backdrop-blur-xl border border-white/10 rounded-full p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.22)]"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-[#0A0A0A]' : 'text-white/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Contact Pill */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          {/* EN / ID Toggle */}
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center bg-[#111318]/95 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
          >
            {(['en', 'id'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                    active ? 'text-[#0A0A0A]' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-active-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-full"
                    />
                  )}
                  <Globe className="w-3 h-3 relative z-10" />
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Contact CTA Pill */}
          <motion.button
            type="button"
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden sm:inline-flex items-center gap-2 bg-[#111318]/95 backdrop-blur-xl text-white border border-white/10 rounded-full pl-4 pr-3 py-2 text-[13px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:bg-[#1b1f29] transition-colors cursor-pointer"
          >
            <span>{t.contactMe}</span>
            <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </motion.button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 rounded-full bg-[#111318]/95 border border-white/10 text-white flex items-center justify-center shadow-md"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto md:hidden mt-3 bg-[#111318]/95 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white text-[#0A0A0A]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#3B82F6] text-white text-sm font-semibold"
              >
                <span>{t.contactMe}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
