import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = ['All', 'Coffee', 'Frappes', 'Snacks', 'Desserts', 'Beverages'];

const menuItems = [
  {
    id: 1,
    name: 'Hot Chocolate',
    category: 'Beverages',
    price: '₹220',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544787210-2213d2427507?auto=format&fit=crop&q=80&w=800',
    description: 'Rich Belgian chocolate swirled with creamy steamed milk and marshmallows.',
  },
  {
    id: 2,
    name: 'Pasta Alfredo',
    category: 'Snacks',
    price: '₹340',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1645112481338-305730cb191b?auto=format&fit=crop&q=80&w=800',
    description: 'Penne pasta tossed in authentic creamy parmesan sauce with fresh herbs.',
  },
  {
    id: 3,
    name: 'Tiramisu Frappe',
    category: 'Frappes',
    price: '₹280',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    description: 'Blended coffee with mascarpone flavors, topped with cocoa dust.',
  },
  {
    id: 4,
    name: 'KitKat Shake',
    category: 'Frappes',
    price: '₹240',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    description: 'Crunchy KitKat bits blended with decadent chocolate and vanilla ice cream.',
  },
  {
    id: 5,
    name: 'Iced Latte',
    category: 'Coffee',
    price: '₹180',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
    description: 'Double shot espresso over chilled milk and ice. Pure refreshment.',
  },
  {
    id: 6,
    name: 'Oriental Hakka Noodles',
    category: 'Snacks',
    price: '₹260',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800',
    description: 'Classic wok-tossed noodles with colorful vegetables and savory oriental spices.',
  },
  {
    id: 7,
    name: 'Piri Piri French Fries',
    category: 'Snacks',
    price: '₹160',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    description: 'Golden crispy fries dusted with zingy and hot Piri Piri seasoning.',
  },
  {
    id: 8,
    name: 'Nutella Croissant',
    category: 'Desserts',
    price: '₹190',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    description: 'Flaky butter croissant filled with thick, warm Nutella spread.',
  },
  {
    id: 9,
    name: 'Classic Cold Coffee',
    category: 'Coffee',
    price: '₹150',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800',
    description: 'Our signature blend cold brewed and served with a scoop of vanilla.',
  },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-900/30" id="menu">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-gold-500 font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Curated Menu
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-mocha-100 mb-6"
          >
            The MOC <span className="italic text-gold-500">Signatures</span>
          </motion.h2>
          
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-8 py-3 rounded-full text-sm font-display tracking-widest uppercase transition-all duration-300",
                  activeTab === cat 
                    ? "bg-gold-500 text-mocha-950 font-bold shadow-lg shadow-gold-500/20" 
                    : "glass text-mocha-100/60 hover:text-mocha-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="group relative"
              >
                <div className="border border-white/10 p-6 flex flex-col h-full hover:border-gold-500/40 transition-all duration-500 bg-mocha-800/20 backdrop-blur-sm">
                  <div className="relative aspect-square overflow-hidden mb-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-gold-500 text-black text-[10px] font-black px-2 py-1 uppercase tracking-tighter z-10">
                       Best Seller
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-serif italic text-mocha-100 group-hover:text-gold-500 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-xl font-bold font-display text-gold-500">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-white/40 font-light text-xs leading-relaxed mb-8">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <button className="w-full py-4 border border-gold-500 text-gold-500 font-bold uppercase tracking-widest text-[10px] hover:bg-gold-500 hover:text-black transition-all">
                      ADD TO ORDER
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center">
           <button className="group flex items-center gap-4 mx-auto text-gold-500 font-display font-medium tracking-[0.2em] uppercase hover:gap-6 transition-all duration-300">
             View Full Digital Menu <ArrowRight className="w-5 h-5" />
           </button>
        </div>
      </div>
    </section>
  );
}
