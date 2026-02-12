
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 h-[70vh] flex flex-col items-center justify-center text-center space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <Activity size={120} className="text-slate-200 dark:text-slate-800" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl font-black text-sky-500">404</span>
        </div>
      </motion.div>
      
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold dark:text-white">Pulse Not Found</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          The page you are looking for has flatlined or moved to a different wing of the hospital.
        </p>
      </div>

      <Link to="/">
        <Button size="lg">Return to Life (Home)</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
