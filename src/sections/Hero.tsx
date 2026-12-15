import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { copy, profileData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { lang } = useLanguage();
  const t = copy[lang].hero;
  const [isHovering, setIsHovering] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightLabelRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      tl.to(leftTextRef.current, { y: -40, opacity: 0.2, ease: 'none' }, 0)
        .to(rightLabelRef.current, { y: -40, opacity: 0.2, ease: 'none' }, 0)
        .to(wordmarkRef.current, { y: 36, scale: 1.06, ease: 'none' }, 0)
        .to(portraitInnerRef.current, { y: 20, scale: 0.97, ease: 'none' }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 h-screen min-h-[540px] w-full bg-white text-[#0A0A0A] overflow-hidden"
    >
      {/* Left Editorial Statement — Positioned absolutely on desktop so it never pushes the portrait down */}
      <div
        ref={leftTextRef}
        className="relative z-20 pt-24 px-6 sm:px-10 lg:p-0 lg:absolute lg:top-[22%] lg:left-14 max-w-[280px] sm:max-w-[310px] will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-7 h-[2px] bg-[#0A0A0A] mb-3.5" />
          <p className="text-[18px] sm:text-[22px] lg:text-[24px] leading-[1.24] tracking-[-0.025em] font-semibold text-[#0A0A0A]">
            {t.leadBold}{' '}
            <span className="text-[#9CA3AF] font-medium">{t.leadMuted}</span>{' '}
            <span>{t.leadEnd}</span>
          </p>
        </motion.div>
      </div>

      {/* Right Vertical Editorial Label — Positioned absolutely so it never stretches Hero height */}
      <div
        ref={rightLabelRef}
        className="hidden lg:flex flex-col items-center gap-3 select-none absolute top-[20%] right-14 z-20 will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
          <span className="w-px h-7 bg-black/15" />
          <span className="writing-vertical font-mono-label text-[10px] tracking-[0.26em] uppercase text-[#6B7280] font-medium">
            {profileData.verticalAccent}
          </span>
        </motion.div>
      </div>

      {/* Giant Full-Width Wordmark Anchored Cleanly at Bottom */}
      <div
        ref={wordmarkRef}
        className="absolute inset-x-0 bottom-0 z-0 px-2 sm:px-6 flex justify-center items-end select-none pointer-events-none will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-[24vw] sm:text-[22vw] lg:text-[20vw] font-extrabold leading-[0.84] tracking-[-0.045em] text-[#0A0A0A] uppercase whitespace-nowrap pb-1"
        >
          {profileData.displayWord}
        </motion.h1>
      </div>

      {/* Centered Professional Portrait Anchored to Bottom — Always 100% Inside Viewport */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pointer-events-none">
        <div
          ref={portraitInnerRef}
          className="h-[52vh] sm:h-[62vh] lg:h-[72vh] max-h-[480px] min-h-[250px] aspect-square will-change-transform pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="relative w-full h-full flex items-end justify-center select-none"
          >
            {/* Subtle Ambient Hover Glow Behind Portrait */}
            <motion.div
              animate={{
                opacity: isHovering ? 0.6 : 0,
                scale: isHovering ? 1.06 : 0.94,
              }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.45)_0%,rgba(59,130,246,0.22)_48%,rgba(255,255,255,0)_75%)] blur-2xl pointer-events-none"
            />

            <img
              src={profileData.profileImage}
              alt={profileData.fullName}
              draggable={false}
              className="relative w-full h-full object-contain object-bottom mix-blend-multiply transition-transform duration-700 ease-out"
              style={{
                transform: isHovering ? 'scale(1.03)' : 'scale(1)',
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
