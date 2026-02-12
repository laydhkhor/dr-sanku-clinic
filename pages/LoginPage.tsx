
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const LoginPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass p-10 rounded-[40px] border-white/5 space-y-10 shadow-2xl"
      >
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold dark:text-white">Patient Login</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your medical records and appointments.</p>
        </div>

        <form className="space-y-6">
          <Input 
            label="Email" 
            type="email" 
            placeholder="patient@example.com" 
            icon={<Mail size={18} />} 
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            icon={<Lock size={18} />} 
          />
          
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 dark:text-slate-400">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300" /> Remember Me
            </label>
            <button type="button" className="text-sky-500 font-bold hover:underline">Forgot Password?</button>
          </div>
          <Button size="xl" className="w-full gap-2">
            Login <LogIn size={18} />
          </Button>
        </form>

        <div className="text-center">
          <p className="text-slate-500 dark:text-slate-400">
            Don't have an account? <Link to="/signup" className="text-sky-500 font-bold hover:underline">Create Account</Link>
          </p>
        </div>

        <Link to="/" className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-sm hover:text-sky-500 transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </Link>
      </motion.div>
    </div>
  );
};

export default LoginPage;
