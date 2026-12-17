import { motion, useScroll, useSpring } from 'motion/react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Stats from './components/Stats';
import Platforms from './components/Platforms';
import Events from './components/Events';
import Formats from './components/Formats';
import Contact from './components/Contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Platforms />
        <Events />
        <Formats />
        <Contact />
      </main>
    </>
  );
}
