import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Code2, Sparkles, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.2,
          ease: 'expo.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text stagger animation
      const textElements = textRef.current?.querySelectorAll('.animate-text');
      if (textElements) {
        gsap.fromTo(
          textElements,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skills = [
    { icon: Code2, text: 'C#, JavaScript & Java' },
    { icon: Sparkles, text: 'Web Technologies & Products' },
    { icon: Cpu, text: 'API Development' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#0F1219]"
    >
      {/* Vertical Line */}
      <div className="absolute left-8 md:left-16 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#6E00FF]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <div ref={textRef} className="order-2 lg:order-1 lg:pl-12">
            {/* Label */}
            <motion.div
              className="animate-text mb-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#6E00FF] font-semibold tracking-wider text-sm uppercase">
                Introduction
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              className="animate-text text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              LET ME{' '}
              <span className="text-gradient">INTRODUCE</span>{' '}
              MYSELF
            </motion.h2>

            {/* Description */}
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <motion.p
                className="animate-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                I'm a <span className="text-white font-semibold">coding enthusiast</span>, and I love to learn and work with code. I think... 🤷‍♂️
              </motion.p>

              <motion.p
                className="animate-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                I am fluent in classics like{' '}
                <span className="text-[#6E00FF] font-semibold">C#</span>,{' '}
                <span className="text-[#EC4899] font-semibold">JavaScript</span> and{' '}
                <span className="text-[#06B6D4] font-semibold">Java</span>.
              </motion.p>

              <motion.p
                className="animate-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                My field of Interest's are building new{' '}
                <span className="text-white font-semibold">Web Technologies and Products</span>{' '}
                and also in areas related to{' '}
                <span className="text-white font-semibold">API Development</span>.
              </motion.p>

              <motion.p
                className="animate-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Whenever possible, I also apply my passion for developing products with{' '}
                <span className="text-[#8B5CF6] font-semibold">Spring</span>,{' '}
                <span className="text-[#06B6D4] font-semibold">.Net</span> and{' '}
                <span className="text-white font-semibold">Modern Javascript Library and Frameworks</span> like{' '}
                <span className="text-[#6E00FF] font-semibold">React.js</span> and{' '}
                <span className="text-[#EC4899] font-semibold">React Native</span>.
              </motion.p>
            </div>

            {/* Skills Tags */}
            <motion.div
              className="animate-text mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 glass-effect rounded-full"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(110, 0, 255, 0.2)' }}
                  transition={{ duration: 0.3 }}
                >
                  <skill.icon size={16} className="text-[#6E00FF]" />
                  <span className="text-sm text-gray-300">{skill.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <div className="order-1 lg:order-2 relative">
            <div
              ref={imageRef}
              className="relative rounded-2xl overflow-hidden"
              style={{ willChange: 'clip-path' }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#6E00FF]/30 via-[#EC4899]/30 to-[#06B6D4]/30 rounded-3xl blur-2xl opacity-50" />

              {/* Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="/images/profile.png?v=1"
                  alt="Adil Jeddi Radja"
                  className="w-full h-full object-cover"
                />

                {/* RGB Split Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1219]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 px-6 py-3 glass-effect rounded-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                animate={{ y: [0, -10, 0] }}
              >
                <span className="text-2xl font-bold text-gradient">3+</span>
                <span className="block text-xs text-gray-400">Years Experience</span>
              </motion.div>

              {/* Another Floating Badge */}
              <motion.div
                className="absolute -top-4 -right-4 px-6 py-3 glass-effect rounded-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                animate={{ y: [0, 10, 0] }}
              >
                <span className="text-2xl font-bold text-[#06B6D4]">25+</span>
                <span className="block text-xs text-gray-400">Projects</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
