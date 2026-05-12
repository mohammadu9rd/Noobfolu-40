import { motion } from 'motion/react';
import { Coffee, Flame, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    title: 'Freshly Brewed',
    desc: 'Each cup is a masterpiece, brewed with artisanal precision and single-origin beans.',
    icon: Coffee,
    color: 'from-mocha-500/20 to-mocha-900/20',
  },
  {
    title: 'Wood Fired Pizza',
    desc: 'The best handmade pizzas in town, baked in traditional wood-fired ovens for that perfect smoky crust.',
    icon: Flame,
    color: 'from-red-500/10 to-transparent',
  },
  {
    title: 'Cozy Ambience',
    desc: "Designed for comfort, our aesthetic interiors provide the perfect backdrop for your memories.",
    icon: Heart,
    color: 'from-gold-500/10 to-transparent',
  },
];

export default function Features() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-950 relative overflow-hidden">
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group p-10 border border-white/10 overflow-hidden backdrop-blur-xl bg-white/5"
            >
              <div className="relative z-10 flex flex-col items-start text-left">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-all duration-500">
                  <feature.icon className="w-6 h-6 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-2 text-mocha-100 group-hover:text-gold-500 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/40 text-xs font-light leading-relaxed mb-8">
                  {feature.desc}
                </p>
                
                <a href="#" className="text-gold-500 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-4 transition-all">
                  LEARN MORE →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[4rem] bg-gradient-to-r from-mocha-900 to-mocha-800 relative overflow-hidden border border-white/5"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
             <div className="max-w-2xl">
               <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                 Premium Quality and <br />
                 <span className="text-gold-500">Authentic Flavors</span> in Every Bite.
               </h2>
               <p className="text-mocha-100/60 mb-8 max-w-lg">
                 From our wood-fired pizzas to our specialty brews, we ensure only the finest ingredients touch your table. Everything at MOC is crafted with passion.
               </p>
               <div className="flex flex-wrap gap-6">
                 {['No-contact delivery', 'Dine-in Excellence', 'Drive-through'].map((item) => (
                   <div key={item} className="flex items-center gap-3">
                     <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-gold-500" />
                     </div>
                     <span className="text-sm font-display tracking-widest uppercase">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-gold-500/20 flex items-center justify-center">
                   <motion.div
                     animate={{ rotate: 360 }}
                     transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                     className="absolute inset-2 border-2 border-dashed border-gold-500/10 rounded-full"
                   />
                   <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gold-500 p-2 overflow-hidden shadow-2xl shadow-gold-500/50">
                      <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600" alt="Pizza" className="w-full h-full object-cover rounded-full rotate-12" />
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
