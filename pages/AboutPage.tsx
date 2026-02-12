
import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Heart, Shield, Star, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Doctor Identity */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h1 className="text-5xl font-extrabold dark:text-white">Meet Dr. Julian <br /><span className="text-sky-500 underline underline-offset-8">Sterling</span></h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium italic">
              "My philosophy is simple: Listen first, treat second. Modern medicine is most powerful when combined with deep human empathy."
            </p>
          </div>

          <div className="space-y-8 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              With over 15 years of experience in cardiovascular medicine, Dr. Julian Sterling has dedicated his life to advancing heart health through both clinical excellence and academic research. 
            </p>
            <p>
              He completed his residency at Johns Hopkins and further specialized in non-invasive imaging and preventive cardiology. Today, he is recognized as a leading voice in integrative heart health, often appearing as a guest speaker at international medical symposia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: BookOpen, label: "Education", detail: "Johns Hopkins University" },
              { icon: Award, label: "Recognition", detail: "Top Cardiologist '23" },
              { icon: Users, label: "Experience", detail: "15+ Years Clinical" },
              { icon: Shield, label: "Certification", detail: "Board Certified" },
            ].map((box, i) => (
              <div key={i} className="glass p-6 rounded-3xl space-y-2 border-white/5">
                <box.icon className="text-sky-500 mb-2" size={24} />
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{box.label}</p>
                <p className="text-lg font-bold dark:text-white">{box.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visuals and Expertise */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          <div className="relative rounded-[60px] overflow-hidden group">
            <img 
              src="https://picsum.photos/id/65/1200/1600" 
              alt="Dr. Sterling" 
              className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 right-12 text-white">
              <p className="text-3xl font-bold">Excellence in every beat.</p>
              <p className="text-slate-400">Pioneer in Preventive Cardiology</p>
            </div>
          </div>

          <div className="glass rounded-[40px] p-12 space-y-8 border-emerald-500/10">
            <h3 className="text-2xl font-bold dark:text-white flex items-center gap-3">
              <Heart className="text-sky-500" /> Professional Philosophy
            </h3>
            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                Dr. Sterling believes in treating the patient, not just the symptom. Every consultation is an opportunity to explore the lifestyle factors—diet, stress, sleep—that contribute to cardiovascular health.
              </p>
              <ul className="grid gap-3">
                {["Evidence-based protocols", "Patient-first decision making", "Holistic health integration", "State-of-the-art diagnostics"].map((point, i) => (
                  <li key={i} className="flex items-center gap-3 dark:text-slate-200">
                    <div className="w-2 h-2 rounded-full bg-sky-500" /> {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
