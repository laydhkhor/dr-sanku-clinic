
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Github, Twitter, Linkedin, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="z-10 bg-white dark:bg-slate-950 pt-24 pb-12 mt-20 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-teal-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <h1 className="text-xl font-extrabold tracking-tight dark:text-white">Sterling<span className="text-sky-500">Health</span></h1>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Dr. Julian Sterling provides premium cardiac care and wellness coaching. Modern diagnostics combined with human empathy.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full glass border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-sky-500 hover:text-white transition-all">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold dark:text-white">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Dr. Sterling', 'Contact & Booking', 'Patient Portal'].map((link, i) => (
                <li key={i}>
                  <Link to="#" className="text-slate-500 dark:text-slate-400 hover:text-sky-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold dark:text-white">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-500 dark:text-slate-400">
                <MapPin className="text-sky-500 flex-shrink-0" size={18} />
                <span>42 Medical Pkwy, Suite 100, Metropolis, NY 10001</span>
              </li>
              <li className="flex gap-3 text-slate-500 dark:text-slate-400">
                <Phone className="text-sky-500 flex-shrink-0" size={18} />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex gap-3 text-slate-500 dark:text-slate-400">
                <Mail className="text-sky-500 flex-shrink-0" size={18} />
                <span>office@sterlinghealth.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold dark:text-white">Newsletter</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Get healthy tips and updates directly in your inbox.</p>
            <div className="flex glass rounded-2xl overflow-hidden border-slate-200 dark:border-white/10 p-1">
              <input type="email" placeholder="Email" className="bg-transparent flex-grow px-4 py-2 outline-none text-sm dark:text-white" />
              <button className="bg-sky-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-sky-600 transition-colors">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center">
            &copy; {new Date().getFullYear()} Dr. Julian Sterling. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link to="#" className="hover:text-sky-500">Privacy Policy</Link>
            <Link to="#" className="hover:text-sky-500">Terms of Service</Link>
            <Link to="#" className="hover:text-sky-500">Disclaimer</Link>
          </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-slate-500 dark:text-slate-600 max-w-3xl mx-auto leading-relaxed uppercase tracking-tighter">
          Disclaimer: The information on this website is for informational purposes only and does not substitute professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
