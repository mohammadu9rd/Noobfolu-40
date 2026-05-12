import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden" id="home">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-pouring-milk-into-a-cup-of-coffee-34444-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-mocha-950" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-[0.5em] uppercase">
            Civil Lines, Raipur
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-serif text-white max-w-5xl cursor-default leading-[0.9] italic font-light"
        >
          Brewed for <br/>
          <span className="not-italic font-bold">Conversations.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 text-white/60 font-light max-w-sm text-lg leading-relaxed"
        >
          One of Raipur's most loved youth cafés. A premium space where artisanal coffee meets cinematic vibes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-8"
        >
          <button className="px-10 py-5 bg-gold-500 text-black font-bold uppercase text-sm tracking-widest shadow-[0_0_40px_rgba(217,119,6,0.25)] hover:scale-105 transition-all duration-300">
            EXPLORE MENU
          </button>
          
          <div className="flex flex-col items-start gap-2">
            <div className="flex text-gold-500 text-xl tracking-tighter">
              ★★★★<span className="text-white/20">★</span>
            </div>
            <span className="text-[10px] font-bold opacity-40 uppercase tracking-[0.2em]">1133+ Google Reviews (4.1)</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 15, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[10%] hidden lg:block opacity-30 select-none pointer-events-none"
      >
        <img src="https://www.pngplay.com/wp-content/uploads/1/Roasted-Coffee-Beans-Free-PNG.png" alt="Coffee Bean" className="w-24 h-auto" />
      </motion.div>
      
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-40 right-[15%] hidden lg:block opacity-20 select-none pointer-events-none"
      >
        <img src="https://www.pngplay.com/wp-content/uploads/1/Roasted-Coffee-Beans-Free-PNG.png" alt="Coffee Bean" className="w-32 h-auto" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-gold-500 via-gold-500/20 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
