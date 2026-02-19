import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo?: string;
  category: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Ronsox',
    description: 'Waste Bank Mobile App - A comprehensive solution for waste management and recycling with reward points system. Users can schedule pickups, track their environmental impact, and earn rewards.',
    image: '/images/project-ronsox.jpg',
    tech: ['React Native', 'Firebase', 'Node.js'],
    github: 'https://github.com/adiljeddiradja/Ronsox-WasteBank-MobileApp',
    category: 'Mobile App',
  },
  {
    id: 2,
    title: 'Enigma Shop',
    description: 'Full-featured E-commerce platform with product catalog, shopping cart, user authentication, and payment integration. Built with modern React patterns and state management.',
    image: '/images/project-enigma.jpg',
    tech: ['React.js', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/adiljeddiradja/Enigma-Shop-React',
    category: 'Web App',
  },
  {
    id: 3,
    title: 'Warung Makan',
    description: 'Food ordering platform for local restaurants featuring menu management, order tracking, and delivery system. Includes both customer and admin dashboards.',
    image: '/images/project-warung.jpg',
    tech: ['React.js', 'Java', 'PostgreSQL'],
    github: 'https://github.com/adiljeddiradja/Warung-Makan---React.Js',
    category: 'Web App',
  },
  {
    id: 4,
    title: 'Todo List API',
    description: 'RESTful API for task management built with Spring Boot. Features include user authentication, task CRUD operations, categories, and priority levels with comprehensive documentation.',
    image: '/images/project-todoapi.jpg',
    tech: ['Spring Boot', 'Java', 'MySQL'],
    github: 'https://github.com/adiljeddiradja/Todolist',
    category: 'Backend API',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current;
      if (!cards) return;

      // Calculate scroll distance
      const scrollWidth = cards.scrollWidth - window.innerWidth + 100;

      // Horizontal scroll animation
      gsap.to(cards, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Card 3D rotation based on position
      const cardElements = cards.querySelectorAll('.project-card');
      cardElements.forEach((card) => {
        gsap.fromTo(
          card,
          { rotateY: 15, opacity: 0.5 },
          {
            rotateY: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: gsap.getById('horizontal'),
              start: 'left 80%',
              end: 'left 20%',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#0F1219]"
    >
      {/* Header - Outside scroll container */}
      <div className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.span
            className="text-[#6E00FF] font-semibold tracking-wider text-sm uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.span>
          
          <motion.h2
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            My Recent{' '}
            <span className="text-gradient">Works</span>
          </motion.h2>
          
          <motion.p
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Here are a few projects I've worked on recently
          </motion.p>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div ref={containerRef} className="relative h-screen">
        <div
          ref={cardsRef}
          className="absolute top-1/2 left-0 -translate-y-1/2 flex gap-8 px-8 md:px-16"
          style={{ perspective: '1000px' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card flex-shrink-0 w-[85vw] md:w-[600px] lg:w-[700px]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="group relative h-full glass-effect rounded-2xl overflow-hidden">
                {/* Image */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1219] via-[#0F1219]/50 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-4 py-1 glass-effect rounded-full">
                    <span className="text-xs font-medium text-[#6E00FF]">{project.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm md:text-base mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs bg-[#6E00FF]/20 text-[#6E00FF] rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg text-white text-sm hover:bg-[#6E00FF]/20 transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </motion.a>
                    
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6E00FF] to-[#EC4899] rounded-lg text-white text-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6E00FF]/10 to-[#EC4899]/10" />
                </div>
              </div>
            </motion.div>
          ))}

          {/* View All Card */}
          <motion.div
            className="project-card flex-shrink-0 w-[85vw] md:w-[400px] flex items-center justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.a
              href="https://github.com/adiljeddiradja?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center p-12 glass-effect rounded-2xl border-2 border-dashed border-[#6E00FF]/30 hover:border-[#6E00FF] transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-r from-[#6E00FF] to-[#EC4899] flex items-center justify-center mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <Code2 size={32} className="text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-2">View All Projects</h3>
              <p className="text-gray-400 text-center">Explore all 25+ repositories on GitHub</p>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
