import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  category: string;
  level: number;
}

const skills: Skill[] = [
  // Mobile Dev
  { name: 'Android', category: 'Mobile', level: 90 },
  { name: 'Kotlin', category: 'Mobile', level: 85 },
  { name: 'React Native', category: 'Mobile', level: 88 },
  
  // Frontend
  { name: 'React.js', category: 'Frontend', level: 92 },
  { name: 'Next.js', category: 'Frontend', level: 85 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 90 },
  { name: 'JavaScript', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 80 },
  
  // Backend
  { name: 'Spring Boot', category: 'Backend', level: 88 },
  { name: 'Laravel', category: 'Backend', level: 82 },
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'Java', category: 'Backend', level: 90 },
  { name: 'C#', category: 'Backend', level: 85 },
  { name: 'PHP', category: 'Backend', level: 78 },
  
  // Database
  { name: 'MySQL', category: 'Database', level: 88 },
  { name: 'PostgreSQL', category: 'Database', level: 82 },
  { name: 'Firebase', category: 'Database', level: 80 },
  { name: 'Room DB', category: 'Database', level: 85 },
  
  // Tools
  { name: 'Git', category: 'Tools', level: 90 },
  { name: 'Docker', category: 'Tools', level: 75 },
  { name: 'Postman', category: 'Tools', level: 92 },
  { name: 'Retrofit', category: 'Tools', level: 88 },
];

const categories = ['All', 'Mobile', 'Frontend', 'Backend', 'Database', 'Tools'];

const categoryColors: Record<string, string> = {
  Mobile: '#EC4899',
  Frontend: '#6E00FF',
  Backend: '#06B6D4',
  Database: '#8B5CF6',
  Tools: '#F472B6',
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate skill cards on scroll
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredSkills]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#0F1219] overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6E00FF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#EC4899]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            className="text-[#6E00FF] font-semibold tracking-wider text-sm uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Expertise
          </motion.span>
          
          <motion.h2
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Professional{' '}
            <span className="text-gradient">Skillset</span>
          </motion.h2>
          
          <motion.p
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technologies I work with to build scalable and dynamic applications
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#6E00FF] to-[#EC4899] text-white'
                  : 'glass-effect text-gray-300 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <motion.div
                className="relative p-4 glass-effect rounded-xl cursor-pointer overflow-hidden"
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  boxShadow: `0 0 30px ${categoryColors[skill.category]}40`
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress Bar Background */}
                <div 
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#6E00FF] to-[#EC4899] transition-all duration-500"
                  style={{ width: hoveredSkill === skill.name ? `${skill.level}%` : '0%' }}
                />
                
                {/* Category Indicator */}
                <div 
                  className="absolute top-2 right-2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: categoryColors[skill.category] }}
                />
                
                {/* Skill Name */}
                <h3 className="text-white font-semibold text-sm sm:text-base">
                  {skill.name}
                </h3>
                
                {/* Category Label */}
                <span className="text-xs text-gray-500 mt-1 block">
                  {skill.category}
                </span>
                
                {/* Level Indicator (shown on hover) */}
                <motion.div
                  className="mt-2 overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: hoveredSkill === skill.name ? 'auto' : 0,
                    opacity: hoveredSkill === skill.name ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Proficiency</span>
                    <span className="text-[#6E00FF] font-semibold">{skill.level}%</span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { value: '25+', label: 'GitHub Repositories' },
            { value: '5+', label: 'Years Coding' },
            { value: '20+', label: 'Technologies' },
            { value: '76', label: 'Contributions (2025)' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 glass-effect rounded-xl"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-3xl md:text-4xl font-bold text-gradient">
                {stat.value}
              </span>
              <span className="block mt-2 text-sm text-gray-400">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
