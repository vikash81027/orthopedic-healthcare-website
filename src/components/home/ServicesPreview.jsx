import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bone, Dumbbell, Activity, Stethoscope, Syringe, HeartPulse, ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const ServicesPreview = () => {
  const services = [
    {
      icon: <Bone size={36} strokeWidth={1.5} />,
      title: "Joint Replacement",
      description: "Total and partial hip, knee, and shoulder replacements using the latest prosthetics and minimally invasive techniques."
    },
    {
      icon: <Dumbbell size={36} strokeWidth={1.5} />,
      title: "Sports Medicine",
      description: "Comprehensive care for sports injuries including ACL reconstruction, rotator cuff repair, and athletic performance recovery."
    },
    {
      icon: <Activity size={36} strokeWidth={1.5} />,
      title: "Spine Surgery",
      description: "Advanced spinal procedures for herniated discs, spinal stenosis, scoliosis, and degenerative conditions."
    },
    {
      icon: <Stethoscope size={36} strokeWidth={1.5} />,
      title: "Fracture Care",
      description: "Emergency and scheduled treatment for all types of fractures with expert surgical and non-surgical approaches."
    },
    {
      icon: <Syringe size={36} strokeWidth={1.5} />,
      title: "Arthroscopy",
      description: "Minimally invasive joint surgery for diagnosis and treatment of joint problems with faster recovery times."
    },
    {
      icon: <HeartPulse size={36} strokeWidth={1.5} />,
      title: "Physical Therapy",
      description: "Personalized rehabilitation programs to restore strength, flexibility, and mobility after injury or surgery."
    }
  ];

  return (
    <section id="services" className="section-padding bg-meddical-offWhite">
      <div className="container-custom">
        <SectionHeader 
          subtitle="Care You Can Believe In"
          title="Our Orthopedic Services"
          description="We provide specialized orthopedic treatments using cutting-edge technology and techniques to help you get back to an active, pain-free life."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-meddical-lightBlue group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="w-16 h-16 bg-meddical-offWhite rounded-2xl flex items-center justify-center text-meddical-accentBlue mb-6 group-hover:bg-meddical-navy group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-meddical-navy mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                {service.description}
              </p>
              <Link 
                to="/services"
                className="flex items-center gap-2 text-sm font-bold text-meddical-navy group-hover:text-meddical-accentBlue transition-colors"
              >
                Learn More <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
