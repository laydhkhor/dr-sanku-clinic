
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, ShieldCheck, Globe } from 'lucide-react';
import Button from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold dark:text-white">Get in <span className="text-sky-500">Touch</span></h1>
          <p className="text-xl text-slate-500 dark:text-slate-400">Reach out for consultations, inquiries, or emergencies.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass p-10 rounded-[40px] border-white/5 space-y-10">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-sky-500/20 rounded-2xl text-sky-500">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold dark:text-white">Primary Clinic</h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    Sterling Health Plaza, 42 Medical Pkwy, <br />
                    Suite 100, Metropolis, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-emerald-500/20 rounded-2xl text-emerald-500">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold dark:text-white">Phone Support</h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Main: (555) 123-4567</p>
                  <p className="text-slate-500 dark:text-slate-400">Emergency: (555) 999-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-amber-500/20 rounded-2xl text-amber-500">
                  <Clock size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold dark:text-white">Working Hours</h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Mon - Fri: 09:00 AM - 05:00 PM</p>
                  <p className="text-slate-500 dark:text-slate-400">Sat: 10:00 AM - 02:00 PM (Appt only)</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-[40px] border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Globe className="text-sky-500" />
                <p className="font-bold dark:text-white">Available for Virtual Sessions Worldwide</p>
              </div>
              <div className="w-12 h-6 bg-sky-500/20 rounded-full flex items-center px-1">
                <div className="w-4 h-4 bg-sky-500 rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-10 rounded-[40px] border-white/5"
          >
            <form className="space-y-6">
              <Input label="Full Name" placeholder="John Doe" />
              <Input label="Email Address" type="email" placeholder="john@example.com" />
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">Inquiry Type</label>
                <select className="w-full bg-slate-100 dark:bg-white/5 p-4 rounded-2xl outline-none focus:ring-2 ring-sky-500/50 transition-all dark:text-white appearance-none border border-transparent focus:border-sky-500/30">
                  <option>General Inquiry</option>
                  <option>Appointment Booking</option>
                  <option>Medical Question</option>
                  <option>Feedback</option>
                </select>
              </div>
              <Textarea label="Message" rows={5} placeholder="How can we help?" />
              <Button size="xl" className="w-full gap-2 group">
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={14} /> HIPAA Compliant Messaging
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
