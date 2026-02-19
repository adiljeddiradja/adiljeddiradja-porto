import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const orbitalShapes = [
  { shape: 'triangle', size: 20, duration: 20, delay: 0, distance: 120 },
  { shape: 'circle', size: 15, duration: 30, delay: 5, distance: 180 },
  { shape: 'cross', size: 25, duration: 25, delay: 10, distance: 140 },
  { shape: 'square', size: 18, duration: 35, delay: 15, distance: 200 },
  { shape: 'diamond', size: 22, duration: 28, delay: 8, distance: 160 },
  { shape: 'ring', size: 30, duration: 40, delay: 3, distance: 220 },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text parallax
      gsap.to(textRef.current, {
        y: -100,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/images/hero-bg.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1219]/70 via-[#0F1219]/50 to-[#0F1219]" />
      </div>

      {/* Orbital Shapes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {orbitalShapes.map((shape, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{
              width: shape.size,
              height: shape.size,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: shape.delay,
            }}
          >
            <div
              className="absolute"
              style={{
                transform: `translateX(${shape.distance}px)`,
              }}
            >
              {shape.shape === 'triangle' && (
                <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[20px] border-l-transparent border-r-transparent border-b-[#6E00FF] opacity-60" />
              )}
              {shape.shape === 'circle' && (
                <div className="w-full h-full rounded-full bg-[#EC4899] opacity-40" />
              )}
              {shape.shape === 'cross' && (
                <div className="relative w-full h-full">
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-[#06B6D4] -translate-y-1/2" />
                  <div className="absolute top-0 left-1/2 w-1 h-full bg-[#06B6D4] -translate-x-1/2" />
                </div>
              )}
              {shape.shape === 'square' && (
                <div className="w-full h-full bg-[#8B5CF6] rotate-45 opacity-50" />
              )}
              {shape.shape === 'diamond' && (
                <div className="w-full h-full bg-[#F472B6] rotate-45 opacity-40" />
              )}
              {shape.shape === 'ring' && (
                <div className="w-full h-full rounded-full border-2 border-[#6E00FF] opacity-50" />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div
        ref={textRef}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 text-lg sm:text-xl text-gray-300">
            Hi There!
            <motion.span
              animate={{ rotate: [0, 20, -10, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            >
              👋
            </motion.span>
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
        >
          <span className="text-white">I'M </span>
          <span className="text-gradient">ADIL JEDDI RADJA</span>
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(20px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-8"
        >
          <span className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-light tracking-wider">
            Software Developer
          </span>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-12"
        >
          <motion.button
            onClick={scrollToAbout}
            className="group relative px-8 py-4 bg-transparent border-2 border-[#6E00FF] text-white font-semibold rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#6E00FF] to-[#EC4899] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              LET ME INTRODUCE MYSELF
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronDown size={20} />
              </motion.span>
            </span>
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-center gap-6"
        >
          <motion.a
            href="https://github.com/adiljeddiradja"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-effect text-white hover:bg-[#6E00FF]/20 transition-colors duration-300"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github size={24} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/adil-jeddi-radja-3a6093298/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-effect text-white hover:bg-[#6E00FF]/20 transition-colors duration-300"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Linkedin size={24} />
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0F1219] to-transparent" />
    </section>
  );
}
