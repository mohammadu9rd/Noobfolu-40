import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Anjali Sharma',
    review: 'Delicious food, cozy ambiance, and excellent service. The Frappes are a must-try for everyone visitng Civil Lines!',
    rating: 5,
    tag: 'Regular Customer',
  },
  {
    name: 'Rahul Verma',
    review: 'Best handmade pizza in town. The crust is perfect and the toppings are generous. Truly premium vibe.',
    rating: 5,
    tag: 'Food Critic',
  },
  {
    name: 'Priya Das',
    review: 'Perfect youth café vibe. Always my go-to place for meetings or just hanging out with friends. 10/10 recommend.',
    rating: 4,
    tag: 'Frequent Visitor',
  },
  {
    name: 'Vikram Singh',
    review: 'The library cafe concept is amazing. One of the few places in Raipur where you can actually enjoy silence and high-end coffee.',
    rating: 5,
    tag: 'Coffee Enthusiast',
  },
];

export default function Reviews() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-900/10 overflow-hidden" id="reviews">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold-500 font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
            >
              Testimonials
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif text-mocha-100"
            >
              Voices from our <br />
              <span className="italic text-gold-500">MOC Family</span>
            </motion.h2>
          </div>
            <div className="flex items-center gap-4 group cursor-default">
             <div className="flex flex-col items-end">
               <div className="flex gap-1">
                 {[1, 2, 3, 4, 5].map((i) => (
                   <Star key={i} size={16} className={i < 5 ? "text-gold-500" : "text-white/10"} fill="currentColor" />
                 ))}
               </div>
               <p className="text-white/40 text-[10px] mt-2 uppercase tracking-[0.2em] font-bold">
                 1133+ Google Reviews (4.1)
               </p>
             </div>
             <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center group-hover:bg-gold-500 transition-all">
               <span className="font-bold text-gold-500 group-hover:text-black">G</span>
             </div>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="review-swiper py-12"
        >
          {testimonials.map((test, i) => (
            <SwiperSlide key={i}>
              <div className="h-full border border-white/10 p-10 flex flex-col relative group hover:border-gold-500/40 transition-all duration-500 bg-mocha-800/20">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < test.rating ? "text-gold-500" : "text-white/10"} 
                      fill="currentColor" 
                    />
                  ))}
                </div>

                <p className="text-mocha-100/70 text-base font-light font-sans leading-relaxed mb-10 italic flex-1">
                  "{test.review}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center font-bold font-serif text-gold-500 text-sm">
                    {test.name[0]}
                  </div>
                  <div>
                    <h4 className="text-mocha-100 text-sm font-bold font-serif uppercase tracking-widest">{test.name}</h4>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-gold-500 opacity-60">{test.tag}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .review-swiper .swiper-pagination-bullet {
          background: rgba(212, 175, 55, 0.2) !important;
          opacity: 1;
        }
        .review-swiper .swiper-pagination-bullet-active {
          background: #d4af37 !important;
          width: 30px !important;
          border-radius: 5px !important;
        }
        .review-swiper { padding-bottom: 50px !important; }
      `}} />
    </section>
  );
}
