import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code as GitHub, Droplets, Radio, Car, Cpu } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: "Automatic Water Tank Monitoring",
      description: "Developed an automated system for monitoring water level and cleaning operations using sensors. Integrated automatic control mechanisms to improve water maintenance efficiency.",
      image: "https://images.unsplash.com/photo-1550523094-1a134379ddc2?auto=format&fit=crop&q=80&w=800",
      tags: ["Sensors", "Automation", "Hardware"],
      category: "Hardware",
      icon: <Droplets className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Analog Audio Steganography",
      description: "Designed analog audio steganography circuits using operational amplifiers. Implemented signal hiding and retrieval techniques using analog electronics concepts.",
      image: "https://images.unsplash.com/photo-1516280440502-613289013f9f?auto=format&fit=crop&q=80&w=800",
      tags: ["Op-Amps", "Signal Processing", "Analog"],
      category: "Analog",
      icon: <Radio className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Parking Slot Management System",
      description: "Developed a smart parking slot monitoring system using 8051 microcontroller. Implemented automatic slot detection and monitoring functionalities.",
      image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800",
      tags: ["8051 Microcontroller", "Sensors", "Embedded"],
      category: "Embedded",
      icon: <Car className="w-5 h-5" />
    },
    {
      id: 4,
      title: "IC Tester",
      description: "Designed and developed a digital IC testing system. Implemented logic testing techniques for identifying faulty ICs.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
      tags: ["Digital Logic", "Testing", "Hardware"],
      category: "Hardware",
      icon: <Cpu className="w-5 h-5" />
    }
  ];

  const categories = ['All', 'Hardware', 'Embedded', 'Analog'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          
          {/* Project Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === category 
                    ? 'bg-secondary text-white shadow-lg' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-3 rounded-full text-secondary shadow-lg z-20">
                    {project.icon}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-secondary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <a href="#" className="flex items-center text-sm font-semibold text-secondary hover:text-blue-700 transition-colors">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Details
                    </a>
                    <a href="#" className="flex items-center text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                      <GitHub className="w-4 h-4 mr-1" />
                      Source Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
