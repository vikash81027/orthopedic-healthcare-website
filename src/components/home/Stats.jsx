import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Award, Stethoscope, Heart } from 'lucide-react';

const AnimatedCounter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const Stats = () => {
  const stats = [
    {
      icon: <Users size={32} />,
      value: 15000,
      suffix: "+",
      label: "Happy Patients"
    },
    {
      icon: <Award size={32} />,
      value: 25,
      suffix: "+",
      label: "Years Experience"
    },
    {
      icon: <Stethoscope size={32} />,
      value: 35,
      suffix: "+",
      label: "Expert Doctors"
    },
    {
      icon: <Heart size={32} />,
      value: 20000,
      suffix: "+",
      label: "Successful Surgeries"
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-meddical-accentBlue via-[#1285c7] to-meddical-navy" />
      
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                {stat.icon}
              </div>
              <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-2">
                <AnimatedCounter target={stat.value} />
                {stat.suffix}
              </p>
              <p className="text-white/80 text-sm font-medium tracking-wider uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
