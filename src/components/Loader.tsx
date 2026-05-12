import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-mocha-950 flex flex-col items-center justify-center"
      id="loader"
    >
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-20 h-20 border-2 border-gold-500 rounded-full flex items-center justify-center"
        >
          <span className="text-gold-500 text-3xl font-serif font-bold">M</span>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <h2 className="text-xl font-serif text-mocha-100 tracking-[0.5em] uppercase">
          MOC RAIPUR
        </h2>
        <p className="text-gold-500 font-sans text-[10px] mt-2 tracking-[0.3em] uppercase">
          मोरे ओवर कॉफी (मोक)
        </p>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-mocha-900 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="w-full h-full bg-gold-500"
        />
      </div>
    </motion.div>
  );
}
