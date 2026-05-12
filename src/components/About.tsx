import { motion } from 'motion/react';
import { Star, Users, MapPin, Coffee } from 'lucide-react';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Happy Reviews', value: '1133+', icon: Star, suffix: '' },
  { label: 'Star Rating', value: '4.1', icon: Star, color: 'text-gold-500' },
  { label: 'Daily Visitors', value: '450+', icon: Users },
  { label: 'Outlets', value: '2', icon: MapPin },
];

export default function About() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-950 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Images */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2047" 
              alt="Cafe Interior"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-mocha-950 z-20"
          >
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1770" 
              alt="Coffee Art"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-500/10 blur-[80px] rounded-full" />
        </div>

        {/* Right Side: Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-gold-500 font-display font-bold uppercase tracking-[0.3em] text-sm mb-4">
              Our Story
            </h4>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              One of Raipur's Most <br />
              <span className="italic text-gold-500 underline decoration-1 underline-offset-8">Loved Youth Cafés</span>
            </h2>
            <p className="text-gold-500 font-sans tracking-widest mt-2">मोरे ओवर कॉफी (मोक)</p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-mocha-100/60 leading-loose text-lg"
          >
            MOC (More Over Coffee) isn't just about the caffeine; it's about the connection. 
            Located in the heart of Civil Lines, we've created a sanctuary for Raipur's 
            vibrant youth. Whether it's a late-night brainstoming session or an 
            evening with your inner circle, MOC sets the perfect stage.
          </motion.p>

          <div className="grid grid-cols-2 gap-8 pt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-gold-500/50 transition-colors group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <stat.icon className={cn("w-5 h-5", stat.color || "text-mocha-100/40 group-hover:text-gold-500 transition-colors")} />
                  <span className="text-3xl font-serif tracking-tight font-bold group-hover:text-gold-500 transition-colors">
                    {stat.value}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-widest text-mocha-100/40 font-display">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-6 pt-8"
          >
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-mocha-950 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium">
              Join <span className="text-gold-500">5k+</span> coffee lovers <br />
              <span className="text-mocha-100/40">Every week at MOC</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Background Icon */}
      <Coffee className="absolute -bottom-20 -right-20 w-96 h-96 text-white/5 -rotate-12 select-none pointer-events-none" />
    </section>
  );
}
