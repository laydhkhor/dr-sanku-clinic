
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Shield, Clock, Users, ChevronRight, 
  Play, Check, Star, MessageSquare, CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-32 pb-20">
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <BookingSection />
      <HealthTipsSection />
      <TestimonialsSection />
      <FAQSection />
      <ReviewSection />
    </div>
  );
};

const HeroSection = () => (
  <section className="container mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/30 text-sky-500 text-xs font-bold tracking-wider uppercase">
        <Heart size={14} className="fill-current" />
        Advanced Cardiac Care & Wellness
      </div>
      <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] dark:text-white">
        Precision Care for <br />
        <span className="gradient-text">Your Heart's Health</span>
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
        Experience premium healthcare with Dr. Julian Sterling. Combining world-class medical expertise with personalized attention for your holistic well-being.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link to="/contact">
          <Button size="lg" className="flex items-center gap-2 group">
            Schedule Consultation <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
        <Link to="/about">
          <Button variant="outline" size="lg">Learn More</Button>
        </Link>
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative flex justify-center lg:justify-end"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sky-500/20 blur-[80px] rounded-full z-0" />
      
      <div className="relative z-10 rounded-[40px] overflow-hidden glass p-4 border-sky-500/20">
        <img 
          src="https://picsum.photos/id/64/800/1000" 
          alt="Dr. Julian Sterling" 
          className="rounded-[30px] w-full max-w-md object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
        
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 -left-8 glass-dark p-4 rounded-2xl shadow-2xl border-white/10"
        >
          <div className="flex ml-8 items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
              <Shield size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Board Certified</p>
              <p className="text-sm font-bold dark:text-white">Cardiology Spec.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-12 -right-8 glass p-4 rounded-2xl shadow-2xl border-sky-500/20"
        >
          <div className="flex mr-8 items-center gap-3">
            <div className="p-2 bg-sky-500/20 rounded-lg text-sky-500">
              <Users size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Trusted by</p>
              <p className="text-sm font-bold dark:text-slate-800">10,000+ Patients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  </section>
);

const StatsSection = () => (
  <section className="container mx-auto px-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 glass rounded-[40px] p-12 border-white/5">
      {[
        { label: 'Years Experience', value: '15+' },
        { label: 'Successful Procedures', value: '2.5k' },
        { label: 'Happy Families', value: '8k+' },
        { label: 'Medical Awards', value: '12' },
      ].map((stat, i) => (
        <div key={i} className="text-center">
          <h3 className="text-4xl font-extrabold dark:text-white mb-2">{stat.value}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

const AboutSection = () => (
  <section className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="order-2 lg:order-1 space-y-8"
    >
      <h2 className="text-4xl font-extrabold dark:text-white">Dedicated to Medical <span className="text-sky-500">Excellence</span></h2>
      <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
        Dr. Julian Sterling is a distinguished Cardiologist with a fellowship from the American College of Cardiology. His practice focuses on non-invasive diagnostic cardiology and preventative wellness.
      </p>
      <div className="grid gap-4">
        {[
          "Board Certified in Internal Medicine",
          "Fellow of the American College of Cardiology",
          "Former Chief of Cardiology at City Hospital",
          "Awarded Physician of the Year 2023"
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
              <Check size={14} />
            </div>
            <span className="text-slate-700 dark:text-slate-300 font-medium">{item}</span>
          </div>
        ))}
      </div>
      <Link to="/about" className="apple-link text-sky-500 font-bold">
        Read Full Biography
      </Link>
    </motion.div>
    <div className="order-1 lg:order-2">
      <div className="relative">
        <div className="absolute -inset-4 bg-sky-500/10 blur-2xl rounded-[40px]" />
        <img 
          src="https://picsum.photos/id/177/1000/1000" 
          alt="Clinic environment" 
          className="relative rounded-[40px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
    </div>
  </section>
);

const BookingSection = () => {
  const [activeTab, setActiveTab] = useState<'online' | 'offline'>('online');

  return (
    <section className="container mx-auto px-6">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-extrabold dark:text-white">Reserve Your Consultation</h2>
        <p className="text-slate-500 dark:text-slate-400">Choose the consultation mode that suits your lifestyle</p>
      </div>

      <div className="max-w-4xl mx-auto glass rounded-[40px] overflow-hidden border-white/5 shadow-2xl">
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => setActiveTab('online')}
            className={`flex-1 py-6 font-bold text-lg transition-all ${activeTab === 'online' ? 'bg-sky-500 text-white' : 'hover:bg-white/5 dark:text-slate-300'}`}
          >
            Virtual Session
          </button>
          <button 
            onClick={() => setActiveTab('offline')}
            className={`flex-1 py-6 font-bold text-lg transition-all ${activeTab === 'offline' ? 'bg-sky-500 text-white' : 'hover:bg-white/5 dark:text-slate-300'}`}
          >
            In-Person Visit
          </button>
        </div>

        <div className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            {activeTab === 'online' ? (
              <motion.div
                key="online"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold dark:text-white">Seamless Online Care</h3>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                    Access specialist medical advice from the comfort of your home. Secure HD video conferencing with end-to-end encryption.
                  </p>
                  <ul className="space-y-3">
                    {['Prescriptions via Email', 'Instant Medical Reports', 'Follow-up Chat Support'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                        <CheckCircle size={18} className="text-sky-500" /> {feat}
                      </li>
                    ))}
                  </ul>
                  <Button variant="secondary" size="lg" className="w-full">
                    Book Video Call - $80
                  </Button>
                </div>
                <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl p-8 text-center border border-sky-500/20">
                  <Play className="mx-auto mb-4 text-sky-500" size={48} />
                  <p className="font-bold dark:text-white">View Platform Demo</p>
                  <p className="text-sm text-slate-500">How our virtual clinic works</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="offline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold dark:text-white">Visit Our Modern Clinic</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                        <CheckCircle size={20} />
                      </div>
                      <div>
                        <p className="font-bold dark:text-white">Sterling Health Plaza</p>
                        <p className="text-sm text-slate-500">42 Medical Pkwy, Suite 100, Metropolis, NY</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="font-bold dark:text-white">Working Hours</p>
                        <p className="text-sm text-slate-500">Mon - Fri: 09:00 AM - 05:00 PM</p>
                      </div>
                    </div>
                  </div>
                  <Button size="lg" className="w-full">
                    Request Appointment
                  </Button>
                </div>
                <div className="rounded-3xl overflow-hidden grayscale">
                  <img src="https://picsum.photos/id/122/600/400" alt="Clinic Location" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const HealthTipsSection = () => (
  <section className="container mx-auto px-6">
    <div className="flex justify-between items-end mb-16">
      <div className="space-y-4">
        <h2 className="text-4xl font-extrabold dark:text-white">Health Tips <span className="text-sky-500">of the Day</span></h2>
        <p className="text-slate-500 dark:text-slate-400">Simple advice for a better heart and a healthier life</p>
      </div>
      <Button variant="ghost" className="hidden md:flex items-center gap-2 apple-link">
        View All Tips <ChevronRight size={18} />
      </Button>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { title: "Hydration for the Heart", content: "Drinking enough water helps your heart pump blood more easily through the vessels.", tag: "Nutrition" },
        { title: "The 30-Minute Rule", content: "Moderate exercise for 30 minutes daily can reduce heart disease risk by 40%.", tag: "Lifestyle" },
        { title: "Stress & Recovery", content: "Quality sleep is the bedrock of cardiovascular recovery and stress management.", tag: "Recovery" },
      ].map((tip, i) => (
        <motion.div 
          key={i}
          whileHover={{ y: -5 }}
          className="p-8 glass rounded-[32px] border-white/5 space-y-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <span className="px-3 py-1 bg-sky-500/10 text-sky-500 text-xs font-bold rounded-full uppercase tracking-widest">{tip.tag}</span>
            <h3 className="text-xl font-bold dark:text-white">{tip.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{tip.content}</p>
          </div>
          <Link to="#" className="apple-link text-sm font-bold dark:text-white flex items-center gap-1 group">
            Read Guide <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className="container mx-auto px-6 bg-slate-900 dark:bg-slate-900/50 rounded-[60px] py-24 overflow-hidden relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent opacity-50" />
    <div className="relative z-10">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-extrabold text-white">Heartfelt Stories</h2>
        <p className="text-slate-400 max-w-xl mx-auto">Read what our patients have to say about their journey to recovery and wellness with Dr. Sterling.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: "Robert Wilson", role: "Cardiac Patient", text: "Dr. Sterling saved my life. His attention to detail during my diagnosis was unlike anything I've experienced." },
          { name: "Sarah Jenkins", role: "Routine Checkup", text: "The virtual consultation was so smooth. It felt like I was right there in the clinic. Truly modern healthcare." },
          { name: "Michael Chen", role: "Post-Surgery Recovery", text: "Exceptional bedside manner and expertise. The recovery plan was personalized and highly effective." },
        ].map((t, i) => (
          <div key={i} className="p-10 bg-white/5 backdrop-blur-xl rounded-[40px] border border-white/10 space-y-6">
            <div className="flex gap-1 text-yellow-500">
              {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
            </div>
            <p className="text-lg text-slate-300 italic leading-relaxed">"{t.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center font-bold text-white">
                {t.name[0]}
              </div>
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "How do I book an appointment?", a: "You can book an appointment through our website's booking section, calling our office directly at (555) 123-4567, or via our patient portal." },
    { q: "What should I bring to my first visit?", a: "Please bring your ID, insurance card, a list of current medications, and any recent medical records or lab results." },
    { q: "Do you offer emergency cardiac care?", a: "For life-threatening emergencies, please call 911 immediately. For urgent but non-life-threatening issues, we offer same-day appointments during clinic hours." },
    { q: "Is virtual consultation covered by insurance?", a: "Most major insurance providers now cover telehealth. We recommend verifying with your provider prior to your session." },
  ];

  return (
    <section className="container mx-auto px-6 max-w-4xl">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-extrabold dark:text-white">Frequently Asked <span className="text-sky-500">Questions</span></h2>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass rounded-3xl overflow-hidden border-white/5">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-6 text-left flex justify-between items-center"
            >
              <span className="font-bold text-lg dark:text-white">{faq.q}</span>
              <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                <ChevronRight className="text-sky-500" />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-slate-500 dark:text-slate-400 leading-relaxed"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const ReviewSection = () => (
  <section className="container mx-auto px-6 max-w-2xl text-center">
    <div className="glass rounded-[50px] p-12 space-y-8 border-sky-500/10">
      <MessageSquare className="mx-auto text-sky-500" size={48} />
      <h2 className="text-3xl font-extrabold dark:text-white">Write a Review</h2>
      <p className="text-slate-500 dark:text-slate-400">Share your experience to help other patients make informed decisions.</p>
      <form className="space-y-4 text-left">
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Full Name" />
          <Input type="email" placeholder="Email Address" />
        </div>
        <Textarea rows={4} placeholder="Your message..." />
        <Button size="lg" className="w-full">Submit Review</Button>
      </form>
    </div>
  </section>
);

export default HomePage;
