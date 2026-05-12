import { motion } from 'motion/react';
import { Coffee, ArrowUp, Send } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-mocha-950/80 backdrop-blur-md pt-24 pb-12 px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border-2 border-gold-500 rounded-full flex items-center justify-center">
                <span className="text-gold-500 font-bold text-lg">M</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold font-serif uppercase tracking-widest text-mocha-100">
                  MOC
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-mocha-100/40 font-medium whitespace-nowrap">
                  मोरे ओवर कॉफी (मोक)
                </span>
              </div>
            </div>
            <p className="text-white/30 text-xs font-light leading-loose">
              Setting new standards for coffee culture in Raipur. Premium brews, exquisite bites, and the perfect ambiance for your everyday conversations.
            </p>
          </div>

          {/* Visit Us */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold opacity-40 tracking-[0.3em] mb-6">Visit Us</span>
            <span className="text-sm font-medium text-mocha-100 leading-relaxed uppercase tracking-wider">
              Akashwani Chowk,<br />
              Civil Lines, Raipur
            </span>
          </div>

          {/* Connect */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold opacity-40 tracking-[0.3em] mb-6">Connect</span>
            <span className="text-sm font-medium text-mocha-100 mb-2 uppercase tracking-wider">077372 83668</span>
            <span className="text-xs font-light text-white/30">hello@mocraipur.com</span>
          </div>

          {/* Socials */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold opacity-40 tracking-[0.3em] mb-6">Discovery</span>
            <div className="flex gap-4">
               {['IG', 'FB', 'TW'].map((social) => (
                 <div 
                   key={social} 
                   className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-[10px] font-bold opacity-40 hover:opacity-100 hover:border-gold-500 hover:text-gold-500 transition-all cursor-pointer"
                 >
                   {social}
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="text-xs italic text-white/20">"Best handmade pizza and youth vibe in town."</div>
           
           <p className="text-[9px] uppercase tracking-[0.4em] text-mocha-100/20 font-bold">
             © 2026 MOC RAIPUR. ALL RIGHTS RESERVED.
           </p>
           
           <button 
             onClick={scrollToTop}
             className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-mocha-950 transition-all duration-500 group"
           >
             <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
           </button>
        </div>
      </div>
    </footer>
  );
}
