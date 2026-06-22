import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech in Electronics and Communication Engineering",
      institution: "NSS College of Engineering, Palakkad",
      period: "2023–Present",
      score: "CGPA: 7.6",
      icon: <GraduationCap className="w-6 h-6 text-white" />
    },
    {
      degree: "Higher Secondary (XII)",
      institution: "Kerala Board of Higher Secondary",
      period: "2023",
      score: "97%",
      icon: <Award className="w-6 h-6 text-white" />
    },
    {
      degree: "Secondary (X)",
      institution: "Kerala Board of Public Examination",
      period: "2021",
      score: "100%",
      icon: <Award className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Education Journey</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-700 rounded-full"></div>

          <div className="space-y-12">
            {educationData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot with Icon */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-secondary to-accent shadow-lg z-10 border-4 border-slate-50 dark:border-slate-900">
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className={`w-full pl-16 md:pl-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
                }`}>
                  <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.degree}</h3>
                    <h4 className="text-lg font-medium text-secondary dark:text-accent mb-4">{item.institution}</h4>
                    
                    <div className={`flex flex-col sm:flex-row items-start ${
                      index % 2 === 0 ? 'md:justify-end md:items-center' : 'md:items-center'
                    } gap-4 text-sm text-slate-600 dark:text-slate-400`}>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700">
                        {item.score}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
