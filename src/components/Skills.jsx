import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Wrench, BookOpen } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 className="w-6 h-6" />,
      skills: ["Python", "C", "Verilog HDL", "8051 Assembly Language"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Hardware",
      icon: <Cpu className="w-6 h-6" />,
      skills: ["Arduino", "FPGA", "Analog Circuits", "Breadboard Prototyping"],
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Software & Tools",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Xilinx Vivado", "Proteus", "LT Spice", "Arduino IDE", "Spyder", "GitHub", "Linux", "Google Colab", "LaTeX"],
      color: "from-orange-500 to-amber-500"
    },
    {
      title: "Libraries",
      icon: <BookOpen className="w-6 h-6" />,
      skills: ["NumPy", "Matplotlib"],
      color: "from-purple-500 to-pink-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl relative overflow-hidden group"
            >
              {/* Background gradient blob */}
              <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${category.color} rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>

              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
              </div>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3 relative z-10"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-secondary dark:hover:border-accent hover:text-secondary dark:hover:text-accent transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
