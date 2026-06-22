import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Microchip, Wifi } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Cpu className="w-6 h-6 text-secondary" />,
      title: "Embedded Systems",
      description: "Experience with microcontrollers, Arduino, and 8051 Assembly."
    },
    {
      icon: <Microchip className="w-6 h-6 text-accent" />,
      title: "FPGA & Verilog",
      description: "Digital system design and prototyping using Xilinx Vivado."
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Analog Electronics",
      description: "Circuit design, operational amplifiers, and signal processing."
    },
    {
      icon: <Wifi className="w-6 h-6 text-green-500" />,
      title: "IoT Fundamentals",
      description: "Connecting hardware to the internet for smart automation."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Summary Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 text-lg text-slate-600 dark:text-slate-400"
          >
            <p>
              I am a dedicated and passionate Electronics and Communication Engineering student at NSS College of Engineering, Palakkad. My academic journey has been driven by a profound curiosity for how things work at the hardware level.
            </p>
            <p>
              I specialize in bridging the gap between hardware and software, with strong foundations in Embedded Systems, FPGA development, and Analog Electronics. I love transforming complex problems into elegant, efficient hardware solutions.
            </p>
            <p>
              Known for my quick learning ability and analytical problem-solving skills, I am always eager to embrace new technologies and methodologies to stay at the forefront of the electronics industry.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl flex flex-col items-start space-y-4"
              >
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
