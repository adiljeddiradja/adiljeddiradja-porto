import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { initSmoothScroll } from './lib/smoothScroll';
import Preloader from './components/Preloader';
import CursorTrail from './components/CursorTrail';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Gallery from './sections/Gallery';
import Experience from './sections/Experience';
import Footer from './sections/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    return initSmoothScroll();
  }, []);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        {/* Top Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#60A5FA] z-[60] pointer-events-none"
          aria-hidden="true"
        />

        <Preloader />
        <CursorTrail />
        <Navigation />
        <main>
          <Hero />
          <div className="relative z-20">
            <About />
            <Skills />
            <Projects />
            <Gallery />
            <Experience />
          </div>
        </main>
        <div className="relative z-20">
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
