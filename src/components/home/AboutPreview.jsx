import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const AboutPreview = () => {
  const features = [
    "Specialized Orthopedic Surgeons",
    "State-of-the-Art Operating Rooms",
    "Advanced Joint Replacement Technology",
    "Comprehensive Rehabilitation Programs"
  ];

  return (
    <section id="about" className="section-padding bg-white mt-16 md:mt-32">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-meddical-lightBlue opacity-40 rounded-full blur-3xl" />
            
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop" 
                alt="Orthopedic surgery in progress" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=1000&auto=format&fit=crop" 
                alt="Doctor with patient x-ray" 
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            
            {/* Experience Badge */}
            <motion.div 
              className="absolute -bottom-6 -right-4 md:-right-6 bg-meddical-navy text-white p-6 rounded-2xl shadow-xl z-20"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-4xl font-serif font-bold text-meddical-accentBlue mb-1">25+</p>
              <p className="text-sm font-medium">Years of<br/>Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">About Us</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-meddical-navy leading-tight mb-6">
              Restoring Mobility, Rebuilding Lives.
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              OrthoPlus is a premier orthopedic healthcare center dedicated to treating bone, joint, and musculoskeletal conditions. Our team of board-certified orthopedic surgeons and specialists use the latest technology to deliver exceptional patient outcomes — from minimally invasive arthroscopy to complex joint replacements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx} 
                  className="flex items-center gap-3 bg-meddical-offWhite p-3 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <CheckCircle2 className="text-meddical-accentBlue shrink-0" size={20} />
                  <span className="text-meddical-navy font-medium text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link 
              to="/about" 
              className="inline-flex items-center gap-2 text-meddical-navy font-bold hover:text-meddical-accentBlue transition-colors group"
            >
              Learn More About Us 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
