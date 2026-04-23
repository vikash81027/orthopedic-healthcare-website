import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="section-padding bg-meddical-offWhite relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-32 h-32 bg-meddical-accentBlue/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-meddical-lightBlue/20 rounded-full blur-3xl" />
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          className="bg-gradient-to-br from-meddical-navy via-[#253285] to-meddical-navy rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-meddical-accentBlue/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-meddical-lightBlue/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-4 text-sm">
              Don't Wait, Take Action
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6 max-w-3xl mx-auto">
              Ready to Live Pain-Free? Book Your Consultation Today.
            </h2>
            <p className="text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
              Our orthopedic specialists are here to help you get back to the activities you love. Schedule your appointment now and take the first step toward recovery.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/appointment" 
                className="inline-flex items-center justify-center gap-2 bg-meddical-accentBlue text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-meddical-navy transition-all duration-300 shadow-lg"
              >
                Book Appointment <ArrowRight size={18} />
              </Link>
              <a 
                href="tel:18004007400" 
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white font-semibold px-8 py-4 rounded-full border-2 border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                <Phone size={18} /> Call: 1-800-400-7400
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
