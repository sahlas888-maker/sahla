import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cloud, Rocket, Car } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Introduction to Internet of Things",
      organization: "NPTEL",
      icon: <Award className="w-8 h-8 text-secondary" />,
      color: "border-secondary"
    },
    {
      title: "Cloud Computing Workshop",
      organization: "TATHVA’24, NIT Calicut",
      icon: <Cloud className="w-8 h-8 text-accent" />,
      color: "border-accent"
    },
    {
      title: "Galactic Problem Solver",
      organization: "NASA International Space Apps Challenge",
      icon: <Rocket className="w-8 h-8 text-orange-500" />,
      color: "border-orange-500"
    },
    {
      title: "AUTONEX Automotive Conclave",
      organization: "ISRO Talk Session",
      icon: <Car className="w-8 h-8 text-emerald-500" />,
      color: "border-emerald-500"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Certifications & Achievements</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass-card p-8 rounded-3xl text-center flex flex-col items-center justify-center border-b-4 ${cert.color} hover:shadow-xl transition-all duration-300 group`}
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {cert.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                {cert.title}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {cert.organization}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
