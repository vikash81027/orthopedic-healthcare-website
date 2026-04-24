import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, MessageCircle, Share2 } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const DoctorsPreview = () => {
  const doctors = [
    {
      name: "Dr. Richard James",
      specialty: "Joint Replacement Specialist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Sports Medicine Expert",
      image: "https://images.squarespace-cdn.com/content/v1/6015b67960bac64bcb525b15/2e55d8e5-6763-4a55-9d64-390b0b976ff4/sarah-johnson-edina-orthopedic-physical-therapist?format=2500w"
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Spine Surgeon",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="doctors" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader 
          subtitle="Trusted Care"
          title="Meet Our Specialists"
          description="Our board-certified orthopedic surgeons bring decades of experience in treating bone, joint, and musculoskeletal conditions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="h-72 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-meddical-navy/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6 text-center">
                <h3 className="text-xl font-serif text-meddical-navy mb-1">{doctor.name}</h3>
                <p className="text-meddical-accentBlue font-medium text-sm uppercase tracking-wider mb-5">{doctor.specialty}</p>
                
                <div className="flex justify-center gap-3 mb-5">
                  {[Share2, MessageCircle, Globe].map((Icon, i) => (
                    <a 
                      key={i}
                      href="#" 
                      className="w-9 h-9 rounded-full bg-meddical-offWhite flex items-center justify-center text-meddical-navy hover:bg-meddical-navy hover:text-white transition-colors duration-200"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
                
                <Link 
                  to="/doctors"
                  className="block w-full py-2.5 bg-meddical-offWhite text-meddical-navy font-semibold rounded-xl hover:bg-meddical-accentBlue hover:text-white transition-colors text-sm"
                >
                  View Profile
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link 
            to="/doctors"
            className="inline-flex items-center gap-2 bg-meddical-navy text-white font-semibold px-8 py-3 rounded-full hover:bg-meddical-accentBlue transition-colors text-sm"
          >
            View All Doctors
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default DoctorsPreview;
