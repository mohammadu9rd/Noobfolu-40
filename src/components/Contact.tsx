import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-900/10" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="space-y-12">
            <div>
              <motion.h4
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-gold-500 font-display font-bold uppercase tracking-[0.4em] text-xs mb-4"
              >
                Reach Out
              </motion.h4>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-serif text-mocha-100"
              >
                Visit the <span className="italic text-gold-500">MOC Sanctuary</span>
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full border border-gold-500/20 flex items-center justify-center">
                     <MapPin className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">Location</h4>
                    <p className="text-mocha-100/60 text-sm leading-relaxed">
                      48/726, Kali Mata Mandir Road,<br />
                      Akashwani Chowk, Civil Lines,<br />
                      Raipur, Chhattisgarh 492001
                    </p>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full border border-gold-500/20 flex items-center justify-center">
                     <Clock className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">Timing</h4>
                    <p className="text-mocha-100/60 text-sm leading-relaxed">
                      Open Daily<br />
                      10:00 AM - 11:30 PM<br />
                      <span className="text-gold-500 text-xs font-bold uppercase tracking-widest">Happy Hours: 2-5 PM</span>
                    </p>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full border border-gold-500/20 flex items-center justify-center">
                     <Phone className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">Phone</h4>
                    <p className="text-mocha-100/60 text-sm leading-relaxed">
                      077372 83668<br />
                      +91 99887 76655
                    </p>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full border border-gold-500/20 flex items-center justify-center">
                     <Mail className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">Email</h4>
                    <p className="text-mocha-100/60 text-sm leading-relaxed">
                      hello@mocraipur.com<br />
                      bookings@mocraipur.com
                    </p>
                  </div>
               </div>
            </div>

            <div className="pt-8 flex gap-6">
               {[Instagram, Facebook, Twitter].map((Icon, i) => (
                 <a 
                   key={i} 
                   href="#" 
                   className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-gold-500 hover:text-mocha-950 transition-all duration-300"
                 >
                   <Icon size={24} />
                 </a>
               ))}
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto rounded-[3rem] overflow-hidden border border-white/5 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.966952865485!2d81.64414007593259!3d21.23315058046894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd165406001d%3A0xc3467657ad690c74!2sMOC%20(More%20Over%20Coffee)%20Civil%20Lines!5e0!3m2!1sen!2sin!4v1715520000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
