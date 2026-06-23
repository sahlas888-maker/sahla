import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight } from 'lucide-react';

const Hero = () => {
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const roleText = "Electronics and Communication Engineering Student";

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 text-center lg:text-left"
          >
            <div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm mb-2"
              >
                Welcome to my portfolio
              </motion.p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                Hi, I'm <span className="text-gradient">Sahla VP</span>
              </h1>
              
              {/* Typing Effect for Role */}
              <motion.h2 
                className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300 h-16 sm:h-auto"
                variants={sentence}
                initial="hidden"
                animate="visible"
              >
                {roleText.split("").map((char, index) => {
                  return (
                    <motion.span key={char + "-" + index} variants={letter}>
                      {char}
                    </motion.span>
                  )
                })}
              </motion.h2>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto lg:mx-0"
            >
              Motivated ECE student with knowledge in FPGA, Verilog HDL, Embedded Systems, Arduino, and Analog Electronics. Passionate about solving real-world problems through technology and innovation.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <a href="#" className="px-8 py-3.5 rounded-full bg-secondary hover:bg-blue-700 text-white font-medium flex items-center justify-center space-x-2.5 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 whitespace-nowrap">
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </a>
              <a href="#contact" className="px-8 py-3.5 rounded-full border-2 border-slate-200 dark:border-slate-800 hover:border-secondary dark:hover:border-accent text-slate-700 dark:text-slate-300 font-medium flex items-center justify-center space-x-2.5 transition-all hover:-translate-y-1 whitespace-nowrap bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <Mail className="w-5 h-5" />
                <span>Contact Me</span>
              </a>
              <a href="#projects" className="px-6 py-3.5 rounded-full text-secondary dark:text-accent font-medium flex items-center justify-center space-x-2 transition-all hover:bg-secondary/10 dark:hover:bg-accent/10 whitespace-nowrap group">
                <span>View Projects</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Abstract decorative background behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-accent rounded-full animate-spin-slow opacity-20 blur-xl"></div>
              
              <div className="relative w-full h-full rounded-full border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden glass-card flex items-center justify-center">
                <img 
                  src="/profile.jpeg" 
                  alt="Sahla VP" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div className="hidden text-slate-300 dark:text-slate-600">
                  <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
