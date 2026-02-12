
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const SignupPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 min-h-[80vh] flex items-center justify-center py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass p-10 rounded-[40px] border-white/5 space-y-8 shadow-2xl"
      >
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold dark:text-white">Create Account</h1>
          <p className="text-slate-500 dark:text-slate-400">Join Sterling Health for personalized care.</p>
        </div>

        <form className="space-y-5">
          <Input 
            label="Full Name" 
            placeholder="Jane Doe" 
            icon={<User size={18} />} 
          />
          <Input 
            label="Email" 
            type="email" 
            placeholder="jane@example.com" 
            icon={<Mail size={18} />} 
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            icon={<Lock size={18} />} 
          />
          
          <div className="p-4 bg-sky-500/5 rounded-2xl border border-sky-500/10 flex gap-3">
            <ShieldCheck className="text-sky-500 flex-shrink-0" size={20} />
            <p className="text-[10px] text-slate-500 leading-tight">By creating an account, you agree to our terms and understand that your data is handled according to HIPAA privacy standards.</p>
          </div>

          <Button size="xl" className="w-full">
            Join Sterling Health
          </Button>
        </form>

        <div className="text-center">
          <p className="text-slate-500 dark:text-slate-400">
            Already have an account? <Link to="/login" className="text-sky-500 font-bold hover:underline">Sign In</Link>
          </p>
        </div>

        <Link to="/" className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-sm hover:text-sky-500 transition-colors">
          <ArrowLeft size={16} /> Back to Website
        </Link>
      </motion.div>
    </div>
  );
};

export default SignupPage;
