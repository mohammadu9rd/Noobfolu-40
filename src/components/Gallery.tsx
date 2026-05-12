import { motion } from 'motion/react';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200',
    title: 'Cafe Interiors',
    size: 'lg',
  },
  {
    url: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=800',
    title: 'Wood Fired Pizza',
    size: 'sm',
  },
  {
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    title: 'Signature Latte',
    size: 'sm',
  },
  {
    url: 'https://images.unsplash.com/photo-1559925357-2d3628b6a11f?auto=format&fit=crop&q=80&w=800',
    title: 'Youth Vibe',
    size: 'md',
  },
  {
    url: 'https://images.unsplash.com/photo-1442544214029-fb446a72e057?auto=format&fit=crop&q=80&w=800',
    title: 'Handmade Pasta',
    size: 'sm',
  },
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
    title: 'Fresh Croissants',
    size: 'lg',
  },
  {
    url: 'https://images.unsplash.com/photo-1463797221720-6b07e6426c24?auto=format&fit=crop&q=80&w=800',
    title: 'Night Ambience',
    size: 'md',
  },
];

export default function Gallery() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-950" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold-500 font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Visual Experience
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-mocha-100"
          >
            Capture the <span className="italic text-gold-500">MOC Vibes</span>
          </motion.h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group rounded-[2rem] overflow-hidden break-inside-avoid cursor-pointer shadow-2xl"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                <h3 className="text-2xl font-serif text-white mb-2">{img.title}</h3>
                <div className="w-12 h-0.5 bg-gold-500 mb-4" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-500 font-bold">@moreovercoffee_moc</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
