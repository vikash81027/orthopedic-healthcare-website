import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ subtitle, title, description, light = false, align = 'center' }) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  
  return (
    <motion.div 
      className={`max-w-2xl mb-14 ${alignClass}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      {subtitle && (
        <p className={`font-bold tracking-widest uppercase mb-3 text-sm ${light ? 'text-meddical-lightBlue' : 'text-meddical-accentBlue'}`}>
          {subtitle}
        </p>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-4 ${light ? 'text-white' : 'text-meddical-navy'}`}>
        {title}
      </h2>
      {description && (
        <p className={`leading-relaxed ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
