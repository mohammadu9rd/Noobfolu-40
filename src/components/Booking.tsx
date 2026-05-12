import { motion } from 'motion/react';
import { Calendar, Users, Clock, Phone, User, Send } from 'lucide-react';

export default function Booking() {
  return (
    <section className="py-24 px-6 md:px-12 bg-mocha-950 relative" id="booking">
      {/* Decorative background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="glass-dark rounded-[3.5rem] overflow-hidden border border-white/5 shadow-2xl flex flex-col lg:flex-row">
          {/* Left: Info */}
          <div className="lg:w-2/5 p-12 md:p-16 bg-gradient-to-br from-mocha-800 to-mocha-950 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-mocha-100 mb-6 leading-tight">
                Secure Your <br />
                <span className="italic text-gold-500">Premium Spot</span>
              </h2>
              <p className="text-mocha-100/60 mb-10 leading-relaxed">
                Whether it's a romantic date or a productive business meeting, MOC provides the perfect upscale setting. Book in advance to avoid waiting.
              </p>
            </div>
            
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center">
                     <Clock className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-mocha-100">Operating Hours</h4>
                    <p className="text-xs text-mocha-100/40 font-display uppercase tracking-widest mt-1">Mon - Sun: 10:00 AM - 11:30 PM</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center">
                     <Phone className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-mocha-100">Contact Support</h4>
                    <p className="text-xs text-mocha-100/40 font-display uppercase tracking-widest mt-1">077372 83668</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="flex-1 p-12 md:p-16">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Name */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500 ml-1">Full Name</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      placeholder="JOHN DOE"
                      className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-mocha-100 focus:outline-none focus:border-gold-500 transition-all placeholder:text-white/10 text-xs tracking-widest uppercase"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500 ml-1">Phone</label>
                  <div className="relative group">
                    <input 
                      type="tel" 
                      placeholder="+91"
                      className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-mocha-100 focus:outline-none focus:border-gold-500 transition-all placeholder:text-white/10 text-xs tracking-widest"
                    />
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500 ml-1">Guests</label>
                  <div className="relative group">
                    <select className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-mocha-100 focus:outline-none focus:border-gold-500 transition-all text-xs tracking-widest uppercase appearance-none cursor-pointer">
                      <option className="bg-mocha-950">1 - 2 Persons</option>
                      <option className="bg-mocha-950">3 - 4 Persons</option>
                      <option className="bg-mocha-950">5 - 8 Persons</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500 ml-1">Date</label>
                  <div className="relative group">
                    <input 
                      type="date" 
                      className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-mocha-100 focus:outline-none focus:border-gold-500 transition-all text-xs invert opacity-30 hover:opacity-100"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-6">
                 <button className="w-full py-5 bg-gold-500 text-black font-bold uppercase tracking-[0.4em] text-xs hover:bg-white transition-all duration-300 flex items-center justify-center gap-4">
                   CONFIRM RESERVATION
                 </button>
                 <p className="text-center text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold">
                   *SMS Confirmation will be sent after review
                 </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
