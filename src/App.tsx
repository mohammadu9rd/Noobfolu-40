/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Features from './components/Features';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    // Mouse movement for glow effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // GSAP Scroll Reveal Initializer
    if (!loading) {
      gsap.utils.toArray<HTMLElement>('section').forEach((section) => {
        gsap.fromTo(section, 
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [loading]);

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative bg-mocha-950 overflow-x-hidden"
        >
          {/* Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gold-500 z-[100] origin-left"
            style={{ scaleX }}
          />

          {/* Cursor Glow Effect */}
          <div 
            className="cursor-glow hidden lg:block" 
            style={{ 
              left: `${mousePos.x}px`, 
              top: `${mousePos.y}px` 
            }}
          />

          <Navbar />
          
          <div className="relative">
            <Hero />
            <About />
            <Menu />
            <Features />
            <Reviews />
            <Gallery />
            <Booking />
            <Contact />
            <Footer />
          </div>
          
          {/* Global Ambient Glows */}
          <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />
          <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-mocha-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />
        </motion.main>
      )}
    </div>
  );
}

