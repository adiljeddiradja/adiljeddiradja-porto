import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { copy, skillsData, type SkillItem } from '../data/portfolio';

type FilterKey = 'Featured' | 'All' | 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Tools';

function SkillRingCard({ skill, index, lang }: { skill: SkillItem; index: number; lang: 'en' | 'id' }) {
  const [hovered, setHovered] = useState(false);
  const size = 84;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.35), ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative bg-white rounded-[24px] p-7 border border-black/[0.05] shadow-[0_6px_28px_rgba(0,0,0,0.035)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
    >
      {/* Subtle Top Radial Brand Glow on Hover (matches reference 00:30) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle at 50% 18%, ${skill.color}24 0%, transparent 68%)`,
        }}
      />

      {/* Circular SVG Progress Ring + Tech Badge */}
      <div className="relative w-[84px] h-[84px] flex items-center justify-center">
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#EEF0F4"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={skill.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.05, delay: 0.12 + Math.min(index * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Center Brand Emblem */}
        <div
          className="absolute w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm tracking-tight shadow-sm transition-transform duration-300"
          style={{
            backgroundColor: `${skill.color}18`,
            color: skill.color,
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
          }}
        >
          {skill.short}
        </div>
      </div>

      {/* Name & Subtitle */}
      <h3 className="relative z-10 mt-5 text-[16px] font-bold text-[#0A0A0A] tracking-[-0.01em]">
        {skill.name}
      </h3>
      <p className="relative z-10 mt-1 text-xs text-[#9CA3AF]">
        {skill.subtitle[lang]}
      </p>

      {/* Percentage Pill */}
      <span
        className="relative z-10 mt-4 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold font-mono-label"
        style={{
          backgroundColor: `${skill.color}16`,
          color: skill.color,
        }}
      >
        {skill.level}%
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const { lang } = useLanguage();
  const t = copy[lang].skills;
  const [filter, setFilter] = useState<FilterKey>('Featured');

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'Featured', label: t.featured },
    { key: 'All', label: t.all },
    { key: 'Frontend', label: 'Frontend' },
    { key: 'Backend', label: 'Backend' },
    { key: 'Mobile', label: 'Mobile' },
    { key: 'Database', label: 'Database' },
    { key: 'Tools', label: 'Tools' },
  ];

  const visibleSkills =
    filter === 'Featured'
      ? skillsData.filter((s) => s.featured)
      : filter === 'All'
        ? skillsData
        : skillsData.filter((s) => s.category === filter);

  return (
    <section
      id="skills"
      className="relative bg-[#F7F8FA] text-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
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

          {/* Subtle Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0F1115] text-white shadow-sm'
                      : 'bg-white text-[#6B7280] border border-black/[0.06] hover:text-[#0A0A0A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {visibleSkills.map((skill, idx) => (
            <SkillRingCard key={skill.name} skill={skill} index={idx} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
