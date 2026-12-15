import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copy, galleryData } from '../data/portfolio';

export default function Gallery() {
  const { lang } = useLanguage();
  const t = copy[lang].gallery;
  const [activeIndex, setActiveIndex] = useState(1);

  const prev = () => {
    setActiveIndex((i) => (i - 1 + galleryData.length) % galleryData.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % galleryData.length);
  };

  const activeItem = galleryData[activeIndex];

  return (
    <section
      id="gallery"
      className="relative bg-white text-[#0A0A0A] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 mb-12 md:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0A0A0A]">
            {t.titleStart}
            <span className="text-accent-italic-light font-semibold pr-1">
              {t.titleAccent}
            </span>
          </h2>
          <p className="mt-3 text-[#6B7280] text-sm sm:text-base max-w-md leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous gallery item"
            className="w-10 h-10 rounded-full border border-black/10 bg-white hover:bg-[#0F1115] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next gallery item"
            className="w-10 h-10 rounded-full border border-black/10 bg-white hover:bg-[#0F1115] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Curved Strip */}
      <div
        className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6"
        style={{ perspective: '1200px' }}
      >
        <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8 py-10">
          {[-2, -1, 0, 1, 2].map((offset) => {
            const idx = (activeIndex + offset + galleryData.length) % galleryData.length;
            const item = galleryData[idx];
            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);

            return (
              <motion.div
                key={`${item.id}-${offset}`}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  scale: isCenter ? 1 : absOffset === 1 ? 0.88 : 0.78,
                  rotateY: offset * -14,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.82 : 0.45,
                  y: absOffset * 10,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative shrink-0 rounded-[24px] overflow-hidden cursor-pointer select-none shadow-[0_18px_50px_rgba(0,0,0,0.12)] ${
                  isCenter
                    ? 'w-[78vw] sm:w-[440px] md:w-[520px] aspect-[16/10] z-20'
                    : absOffset === 1
                      ? 'hidden sm:block sm:w-[240px] md:w-[300px] aspect-[4/3.6] z-10'
                      : 'hidden xl:block xl:w-[210px] aspect-[4/4.2] z-0'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {isCenter && item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Inspect ${item.title}`}
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#0F1115]/90 text-white backdrop-blur-md flex items-center justify-center hover:bg-[#3B82F6] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Active Caption & Index Counter (matches reference 00:41-00:44) */}
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 text-center"
        >
          <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
            {activeItem.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#6B7280]">
            {activeItem.subtitle[lang]}
          </p>
          <p className="mt-2 font-mono-label text-[11px] text-[#9CA3AF] tracking-widest">
            {String(activeIndex + 1).padStart(2, '0')} / {String(galleryData.length).padStart(2, '0')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
