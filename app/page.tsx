import Navigation from "./components/Navigation";
import Marquee from "./components/Marquee";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Stats from "./sections/Stats";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Marquee text="Available for freelance & full-time roles" />
        <About />
        <Stats />
        <Marquee text="Selected work" bgColor="bg-panel-blue" textColor="text-white" />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
