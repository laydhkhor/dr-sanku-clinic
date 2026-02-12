
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const LoadingPage: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative"
      >
        <Heart size={64} className="text-sky-500 fill-sky-500/20" />
        <motion.div 
          className="absolute inset-0 bg-sky-500/20 rounded-full blur-xl"
          animate={{ scale: [1, 2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-sm font-bold tracking-widest text-slate-400 uppercase"
      >
        Sterling Health
      </motion.p>
    </div>
  );
};

export default LoadingPage;
