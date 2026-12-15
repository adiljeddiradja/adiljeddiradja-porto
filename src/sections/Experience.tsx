import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { copy, experienceData } from '../data/portfolio';

export default function Experience() {
  const { lang } = useLanguage();
  const t = copy[lang].experience;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative bg-[#06070A] text-white py-24 md:py-36 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-16 md:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
            {t.titleStart}
            <span className="text-accent-italic font-semibold pr-1">
              {t.titleAccent}
            </span>
          </h2>
          <p className="mt-3 text-[#9CA3AF] text-sm sm:text-base max-w-md leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Spine Track (Desktop: offset after period column; Mobile: left-3) */}
          <div className="absolute left-[11px] md:left-[164px] top-2 bottom-2 w-[2px] bg-white/10" />

          {/* Animated Glowing Blue Spine */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-[11px] md:left-[164px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#93C5FD] via-[#3B82F6] to-[#60A5FA] shadow-[0_0_16px_rgba(59,130,246,0.9)]"
          />

          <div className="space-y-14 md:space-y-16">
            {experienceData.map((item, index) => (
              <motion.div
                key={`${item.role}-${index}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 md:grid-cols-[140px_48px_1fr] items-start pl-9 md:pl-0"
              >
                {/* Period Column */}
                <div className="md:text-right md:pt-2 mb-1.5 md:mb-0">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#6B7280]">
                    {item.period}
                  </span>
                </div>

                {/* Glowing Timeline Node */}
                <div className="absolute left-[5px] top-1.5 md:static md:flex md:justify-center md:pt-2.5">
                  <span className="block w-3.5 h-3.5 rounded-full bg-white ring-4 ring-[#3B82F6]/30 shadow-[0_0_14px_rgba(96,165,250,0.9)]" />
                </div>

                {/* Experience Details */}
                <div className="md:pl-4">
                  <h3 className="text-2xl sm:text-[28px] font-bold text-white tracking-[-0.02em] leading-tight">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#9CA3AF]">
                    {item.company}
                  </p>
                  <p className="mt-3.5 text-sm sm:text-[15px] text-[#9CA3AF] max-w-xl leading-[1.7]">
                    {item.description[lang]}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-[11px] font-medium text-[#D1D5DB] bg-white/[0.04] border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
