import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Digital System Prototyping using FPGA",
      company: "NIELIT Calicut",
      type: "Internship",
      period: "Recent",
      responsibilities: [
        "FPGA-based digital system design",
        "Verilog HDL development",
        "Simulation and synthesis",
        "Hardware implementation using Xilinx Vivado"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
            >
              {/* Decorative side accent */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-secondary to-accent"></div>
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hidden sm:block">
                    <Briefcase className="w-8 h-8 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{exp.role}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-600 dark:text-slate-400">
                      <div className="flex items-center font-medium text-lg">
                        <Building2 className="w-5 h-5 mr-2" />
                        {exp.company}
                      </div>
                      <span className="hidden sm:inline text-slate-300 dark:text-slate-600">•</span>
                      <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-secondary dark:text-blue-400 rounded-full text-sm font-semibold inline-block w-fit">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap bg-slate-50 dark:bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-100 dark:border-slate-700 w-fit">
                  <Calendar className="w-5 h-5 mr-2" />
                  {exp.period}
                </div>
              </div>

              <div className="pl-0 sm:pl-16">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Key Responsibilities & Learnings:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.responsibilities.map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 * i }}
                      className="flex items-start text-slate-600 dark:text-slate-300 bg-white/50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50 group-hover:border-slate-200 dark:group-hover:border-slate-600 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
