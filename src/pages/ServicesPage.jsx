import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bone, Dumbbell, Activity, Stethoscope, Syringe, HeartPulse, Microscope, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { getServices } from '../api';

const defaultServices = [
  {
    icon: <Bone size={36} strokeWidth={1.5} />,
    title: "Joint Replacement",
    description: "Total and partial hip, knee, and shoulder replacements using robotic-assisted techniques.",
    features: ["Hip Replacement", "Knee Replacement", "Shoulder Replacement", "Revision Surgery"]
  },
  {
    icon: <Dumbbell size={36} strokeWidth={1.5} />,
    title: "Sports Medicine",
    description: "Comprehensive care for athletes from weekend warriors to professionals.",
    features: ["ACL Reconstruction", "Rotator Cuff Repair", "Meniscus Surgery", "Performance Rehab"]
  },
  {
    icon: <Activity size={36} strokeWidth={1.5} />,
    title: "Spine Surgery",
    description: "Advanced spinal procedures for herniated discs, stenosis, and scoliosis.",
    features: ["Disc Replacement", "Spinal Fusion", "Decompression", "Scoliosis Correction"]
  },
  {
    icon: <Stethoscope size={36} strokeWidth={1.5} />,
    title: "Fracture Care",
    description: "24/7 emergency and scheduled treatment for all types of fractures.",
    features: ["Emergency Trauma", "Complex Fixation", "Cast & Splinting", "Pediatric Fractures"]
  },
  {
    icon: <Syringe size={36} strokeWidth={1.5} />,
    title: "Arthroscopy",
    description: "Minimally invasive joint surgery for faster diagnosis and recovery.",
    features: ["Knee Arthroscopy", "Shoulder Arthroscopy", "Hip Arthroscopy", "Wrist Arthroscopy"]
  },
  {
    icon: <HeartPulse size={36} strokeWidth={1.5} />,
    title: "Physical Therapy",
    description: "Personalized rehabilitation to restore strength, flexibility, and mobility.",
    features: ["Post-Surgical Rehab", "Sports Rehab", "Manual Therapy", "Pain Management"]
  },
  {
    icon: <Microscope size={36} strokeWidth={1.5} />,
    title: "Regenerative Medicine",
    description: "PRP therapy, stem cell injections, and growth factor treatments.",
    features: ["PRP Therapy", "Stem Cell Treatment", "Viscosupplementation", "Growth Factors"]
  },
  {
    icon: <Zap size={36} strokeWidth={1.5} />,
    title: "Pain Management",
    description: "Interventional and conservative approaches for chronic musculoskeletal pain.",
    features: ["Joint Injections", "Nerve Blocks", "Medication Mgmt", "Alternative Therapy"]
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "Evaluate your condition and review imaging." },
  { step: "02", title: "Diagnosis", desc: "X-rays, MRI, CT scans to pinpoint the issue." },
  { step: "03", title: "Treatment Plan", desc: "Personalized plan for your lifestyle and goals." },
  { step: "04", title: "Treatment", desc: "Expert care using the latest techniques." },
  { step: "05", title: "Recovery", desc: "Rehabilitation to restore full function." },
];

const defaultServiceIcons = [
  <Bone size={36} strokeWidth={1.5} key="bone" />,
  <Dumbbell size={36} strokeWidth={1.5} key="dumbbell" />,
  <Activity size={36} strokeWidth={1.5} key="activity" />,
  <Stethoscope size={36} strokeWidth={1.5} key="stethoscope" />,
  <Syringe size={36} strokeWidth={1.5} key="syringe" />,
  <HeartPulse size={36} strokeWidth={1.5} key="heart" />,
  <Microscope size={36} strokeWidth={1.5} key="microscope" />,
  <Zap size={36} strokeWidth={1.5} key="zap" />,
];

const ServicesPage = () => {
  const [services, setServices] = useState(defaultServices);

  useEffect(() => {
    getServices()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setServices(data);
        }
      })
      .catch((err) => {
        console.error('Failed to load services', err);
      });
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">What We Offer</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">Our Services</h1>
            <p className="text-gray-300 max-w-xl mx-auto">Comprehensive orthopedic treatments to restore mobility and improve quality of life.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const icon = service.icon || defaultServiceIcons[index % defaultServiceIcons.length];
              const features = service.features || [];
              const summary = service.description || service.summary || service.category || 'Outstanding orthopedic care.';

              return (
                <motion.div key={service.id || index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-meddical-lightBlue group"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.4, delay: index * 0.06 }}>
                  <div className="flex gap-6">
                    <div className="w-16 h-16 shrink-0 bg-meddical-offWhite rounded-2xl flex items-center justify-center text-meddical-accentBlue group-hover:bg-meddical-navy group-hover:text-white transition-colors duration-300">
                      {icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif text-meddical-navy mb-3">{service.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{summary}</p>
                      {features.length > 0 && (
                        <div className="grid grid-cols-2 gap-2">
                          {features.map((f, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <CheckCircle2 className="text-meddical-accentBlue shrink-0" size={14} />
                              <span className="text-xs text-gray-700 font-medium">{f}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-meddical-offWhite">
        <div className="container-custom">
          <SectionHeader subtitle="How It Works" title="Your Treatment Journey" description="From consultation to full recovery, here's what to expect at OrthoPlus." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div key={index} className="text-center relative" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-meddical-navy text-white flex items-center justify-center font-serif text-xl font-bold">{item.step}</div>
                <h3 className="text-lg font-serif text-meddical-navy mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-meddical-navy text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Need Orthopedic Care?</h2>
          <p className="text-gray-300 mb-8 max-w-lg mx-auto">Book a consultation and take the first step toward recovery.</p>
          <Link to="/appointment" className="inline-flex items-center gap-2 bg-meddical-accentBlue text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white hover:text-meddical-navy transition-all duration-300">
            Book Appointment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
