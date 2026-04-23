import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Phone, MapPin, ArrowRight, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-meddical-offWhite via-white to-meddical-lightBlue/30 pt-16 pb-32 lg:pt-24 lg:pb-48 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-meddical-lightBlue opacity-10 rounded-bl-[120px] -z-0" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-meddical-accentBlue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-meddical-navy/5 rounded-full blur-2xl" />
      
      {/* Floating shapes */}
      <div className="absolute top-32 right-1/4 w-3 h-3 bg-meddical-accentBlue rounded-full animate-float opacity-40 hidden lg:block" />
      <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-meddical-navy rounded-full animate-float opacity-30 hidden lg:block" style={{ animationDelay: '2s' }} />

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Shield size={18} className="text-meddical-accentBlue" />
              <p className="text-meddical-accentBlue font-bold tracking-widest uppercase text-sm">
                Trusted Orthopedic Care
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-meddical-navy leading-tight mb-6">
              Your Bones, <br />
              <span className="gradient-text">Our Expertise</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
              Specialized orthopedic care for bones, joints & muscles. From fractures to joint replacements — get back to living your best life.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/appointment" 
                className="inline-flex items-center gap-2 bg-meddical-navy text-white font-semibold px-8 py-3.5 rounded-full hover:bg-meddical-accentBlue transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Book Appointment <ArrowRight size={18} />
              </Link>
              <Link 
                to="/services" 
                className="inline-flex items-center gap-2 bg-white text-meddical-navy font-semibold px-8 py-3.5 rounded-full border-2 border-meddical-navy/10 hover:border-meddical-accentBlue hover:text-meddical-accentBlue transition-all duration-300"
              >
                Our Services
              </Link>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div 
            className="lg:w-1/2 relative hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-full h-[480px] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1000&auto=format&fit=crop"
                  alt="Orthopedic doctor examining patient"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating stat card */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-3xl font-serif font-bold text-meddical-accentBlue">20K+</p>
                <p className="text-sm text-gray-600 font-medium">Successful Surgeries</p>
              </motion.div>
              {/* Floating badge */}
              <motion.div 
                className="absolute -top-4 -right-4 bg-meddical-navy text-white p-4 rounded-2xl shadow-xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <p className="text-2xl font-serif font-bold text-meddical-accentBlue">25+</p>
                <p className="text-xs font-medium">Years Experience</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Cards - Bottom */}
      <div className="container-custom absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-full hidden md:block z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-2xl overflow-hidden shadow-2xl mx-4">
          
          {/* Card 1 - Book Appointment */}
          <Link to="/appointment" className="bg-meddical-lightBlue p-8 flex flex-col items-start hover:bg-meddical-navy transition-colors duration-300 group">
            <h3 className="text-xl font-serif mb-3 flex items-center gap-2 text-meddical-navy group-hover:text-white">
              <Calendar className="text-meddical-navy group-hover:text-meddical-lightBlue transition-colors" />
              Book an Appointment
            </h3>
            <p className="text-sm opacity-80 mb-5 text-meddical-navy group-hover:text-gray-300 flex-grow">
              Schedule your orthopedic consultation online. Quick, easy, and secure.
            </p>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-meddical-navy group-hover:text-meddical-lightBlue">
              Book Now <ArrowRight size={16} />
            </span>
          </Link>

          {/* Card 2 - Emergency */}
          <div className="bg-meddical-navy text-white p-8 flex flex-col items-start">
            <h3 className="text-xl font-serif mb-3 flex items-center gap-2 text-white">
              <Phone className="text-meddical-lightBlue" />
              Emergency Case
            </h3>
            <p className="text-sm opacity-80 mb-5 flex-grow">
              Fractures & orthopedic emergencies — we provide 24/7 urgent care.
            </p>
            <p className="text-2xl font-bold text-meddical-lightBlue">1-800-400-7400</p>
          </div>

          {/* Card 3 - Location */}
          <Link to="/contact" className="bg-meddical-accentBlue text-white p-8 flex flex-col items-start hover:bg-[#1285c7] transition-colors duration-300 group">
            <h3 className="text-xl font-serif mb-3 flex items-center gap-2 text-white">
              <MapPin className="text-white" />
              Find Location
            </h3>
            <p className="text-sm opacity-80 mb-5 flex-grow">
              Visit our hospital and orthopedic clinics conveniently located near you.
            </p>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
              Get Directions <ArrowRight size={16} />
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
};

export default Hero;
