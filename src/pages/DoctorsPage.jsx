import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, MessageCircle, Share2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { getDoctors } from '../api';

const defaultDoctors = [
  { name: "Dr. Richard James", specialty: "Joint Replacement Specialist", experience: "20+ Years", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop" },
  { name: "Dr. Sarah Johnson", specialty: "Sports Medicine Expert", experience: "15+ Years", image: "https://images.squarespace-cdn.com/content/v1/6015b67960bac64bcb525b15/2e55d8e5-6763-4a55-9d64-390b0b976ff4/sarah-johnson-edina-orthopedic-physical-therapist?format=2500w" },
  { name: "Dr. Michael Chen", specialty: "Spine Surgeon", experience: "18+ Years", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop" },
  { name: "Dr. Emily Roberts", specialty: "Pediatric Orthopedist", experience: "12+ Years", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop" },
  { name: "Dr. David Kim", specialty: "Trauma & Fracture Care", experience: "16+ Years", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop" },
  { name: "Dr. Lisa Patel", specialty: "Physical Rehabilitation", experience: "10+ Years", image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=800&auto=format&fit=crop" },
];

const fallbackDoctorImages = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
  "https://images.squarespace-cdn.com/content/v1/6015b67960bac64bcb525b15/2e55d8e5-6763-4a55-9d64-390b0b976ff4/sarah-johnson-edina-orthopedic-physical-therapist?format=2500w",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=800&auto=format&fit=crop",
];

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState(defaultDoctors);

  useEffect(() => {
    getDoctors()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDoctors(data);
        }
      })
      .catch((err) => console.error('Failed to load doctors', err));
  }, []);
  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Our Team</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">Our Specialists</h1>
            <p className="text-gray-300 max-w-xl mx-auto">Meet our team of board-certified orthopedic surgeons and specialists.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader subtitle="Expert Care" title="World-Class Orthopedic Team" description="Each of our specialists brings years of fellowship-trained expertise in their respective orthopedic fields." />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => {
              const imageUrl = doctor.photo_url || doctor.image || fallbackDoctorImages[index % fallbackDoctorImages.length];
              const experience = doctor.experience_years ? `${doctor.experience_years}+ Years` : doctor.experience || 'Experienced';
              const specialty = doctor.specialty || 'Orthopedic Specialist';

              return (
                <motion.div key={doctor.id || index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                  <div className="h-72 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-meddical-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                    <img src={imageUrl} alt={doctor.name} className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-meddical-accentBlue text-white text-xs font-semibold px-3 py-1.5 rounded-full">{experience}</span>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-serif text-meddical-navy mb-1">{doctor.name}</h3>
                    <p className="text-meddical-accentBlue font-medium text-sm uppercase tracking-wider mb-5">{specialty}</p>
                    <div className="flex justify-center gap-3 mb-5">
                      {[Share2, MessageCircle, Globe].map((Icon, i) => (
                        <a key={i} href="#" className="w-9 h-9 rounded-full bg-meddical-offWhite flex items-center justify-center text-meddical-navy hover:bg-meddical-navy hover:text-white transition-colors">
                          <Icon size={16} />
                        </a>
                      ))}
                    </div>
                    <Link to="/appointment" className="block w-full py-2.5 bg-meddical-offWhite text-meddical-navy font-semibold rounded-xl hover:bg-meddical-accentBlue hover:text-white transition-colors text-sm">
                      Book Consultation
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-meddical-offWhite text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif text-meddical-navy mb-4">Want to Join Our Team?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">We're always looking for talented orthopedic professionals to join our growing team.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-meddical-navy text-white font-semibold px-8 py-3.5 rounded-full hover:bg-meddical-accentBlue transition-all duration-300">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
};

export default DoctorsPage;
