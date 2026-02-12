
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, User } from 'lucide-react';
import { useTheme } from '../../App';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const menuVariants = {
    closed: { rotate: 0 },
    opened: { rotate: 0 },
  };

  const line1Variants = {
    closed: { rotate: 0, translateY: 0 },
    opened: { rotate: 45, translateY: 8 },
  };

  const line2Variants = {
    closed: { opacity: 1, x: 0 },
    opened: { opacity: 0, x: 20 },
  };

  const line3Variants = {
    closed: { rotate: 0, translateY: 0 },
    opened: { rotate: -45, translateY: -8 },
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 mx-auto z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
        <div className={`flex items-center justify-between rounded-md px-6 py-2 transition-all duration-300 ${scrolled ? 'glass shadow-xl' : 'bg-transparent'}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold tracking-tight dark:text-white">Sterling<span className="text-sky-500">Health</span></h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`apple-link text-sm font-semibold transition-colors ${
                  location.pathname === link.path ? 'text-sky-500' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="p-2 rounded-full"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </Button>
            <Link to="/contact">
              <Button size="sm">Book Appointment</Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="p-2 rounded-full">
                <User size={20} />
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={toggleTheme} className="p-2 transition-colors hover:text-sky-500 dark:text-slate-300">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2 dark:text-white transition-colors relative z-80"
              aria-label="Toggle Menu"
            >
              <motion.svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                animate={isOpen ? "opened" : "closed"}
                variants={menuVariants}
              >
                <motion.rect
                  x="3"
                  y="6"
                  width="18"
                  height="2"
                  rx="1"
                  fill="currentColor"
                  variants={line1Variants}
                  transition={{ duration: 0.3 }}
                />
                <motion.rect
                  x="3"
                  y="11"
                  width="18"
                  height="2"
                  rx="1"
                  fill="currentColor"
                  variants={line2Variants}
                  transition={{ duration: 0.3 }}
                />
                <motion.rect
                  x="3"
                  y="16"
                  width="18"
                  height="2"
                  rx="1"
                  fill="currentColor"
                  variants={line3Variants}
                  transition={{ duration: 0.3 }}
                />
              </motion.svg>
            </button>
          </div>
        </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop with Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-md md:hidden"
            />
            
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[85%] bg-white dark:bg-slate-950 shadow-2xl md:hidden flex flex-col overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-sky-500 shadow-lg bg-slate-100">
                    <img 
                      src="https://picsum.photos/id/64/200/200" 
                      alt="User Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">Patient Portal</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Julian Sterling</p>
                  </div>
                </div>
              </div>

              {/* Drawer Links */}
              <div className="flex-grow py-10 px-8 flex flex-col gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`apple-link text-3xl font-bold transition-colors ${
                      location.pathname === link.path ? 'text-sky-500' : 'text-slate-800 dark:text-white hover:text-sky-500'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <hr className="border-slate-100 dark:border-slate-800 my-2" />
                
                <Link 
                  to="/login" 
                  className="apple-link text-xl font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-4 hover:text-sky-500 transition-colors"
                >
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                    <User size={24} />
                  </div>
                  Login to Portal
                </Link>

                <div className="mt-auto pb-12">
                  <Link to="/contact">
                    <Button size="xl" className="w-full text-lg shadow-2xl shadow-sky-500/30">Book Appointment</Button>
                  </Link>
                  <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-8">
                    Sterling Health &copy; {new Date().getFullYear()}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
