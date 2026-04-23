import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Eye, Heart, Award, Users, ShieldCheck, Clock } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const AboutPage = () => {
  const values = [
    { icon: <Heart size={28} />, title: "Compassion", description: "We treat every patient with empathy, dignity, and personalized attention." },
    { icon: <Award size={28} />, title: "Excellence", description: "Board-certified surgeons using the latest evidence-based orthopedic practices." },
    { icon: <ShieldCheck size={28} />, title: "Integrity", description: "Transparent communication and honest medical recommendations always." },
    { icon: <Users size={28} />, title: "Teamwork", description: "Multidisciplinary collaboration for the best patient outcomes." },
  ];

  const milestones = [
    { year: "1999", event: "OrthoPlus founded with a vision for specialized orthopedic care" },
    { year: "2005", event: "Expanded to 3 clinical locations with 15 specialists" },
    { year: "2012", event: "Introduced robotic-assisted joint replacement surgery" },
    { year: "2018", event: "Recognized as a Center of Excellence for orthopedic care" },
    { year: "2022", event: "Crossed 20,000 successful surgical procedures milestone" },
    { year: "2024", event: "Launched regenerative medicine and stem cell therapy program" },
  ];

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Who We Are</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">About OrthoPlus</h1>
            <p className="text-gray-300 max-w-xl mx-auto">Dedicated to restoring mobility and transforming lives through expert orthopedic care since 1999.</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop" 
                  alt="OrthoPlus hospital facility"
                  className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-meddical-navy text-white p-6 rounded-2xl shadow-xl">
                  <p className="text-3xl font-serif font-bold text-meddical-accentBlue">25+</p>
                  <p className="text-sm">Years of<br/>Excellence</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-serif text-meddical-navy leading-tight mb-6">
                A Legacy of Orthopedic Excellence
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 1999, OrthoPlus began with a simple mission: to provide world-class orthopedic care that helps people move freely and live fully. Over two decades later, we've grown into one of the region's most trusted orthopedic healthcare centers.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our team of 35+ board-certified orthopedic surgeons and specialists has performed over 20,000 successful procedures, from routine fracture care to complex joint replacements and spinal surgeries.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-meddical-offWhite p-4 rounded-xl">
                  <Target className="text-meddical-accentBlue shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-serif text-meddical-navy text-sm mb-1">Our Mission</h4>
                    <p className="text-gray-600 text-xs leading-relaxed">Delivering exceptional orthopedic care with compassion and innovation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-meddical-offWhite p-4 rounded-xl">
                  <Eye className="text-meddical-accentBlue shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-serif text-meddical-navy text-sm mb-1">Our Vision</h4>
                    <p className="text-gray-600 text-xs leading-relaxed">To be the global leader in orthopedic innovation and patient outcomes.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-meddical-offWhite">
        <div className="container-custom">
          <SectionHeader 
            subtitle="What Drives Us"
            title="Our Core Values"
            description="The principles that guide every decision we make and every patient we treat."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-meddical-offWhite flex items-center justify-center text-meddical-accentBlue group-hover:bg-meddical-navy group-hover:text-white transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-lg font-serif text-meddical-navy mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Our Journey"
            title="Milestones & Achievements"
            description="Key moments that shaped OrthoPlus into the orthopedic center of excellence it is today."
          />

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={index}
                className="flex gap-6 mb-8 last:mb-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-meddical-navy text-white flex items-center justify-center font-serif font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-meddical-lightBlue mt-2 min-h-[24px]" />
                  )}
                </div>
                <div className="pt-3">
                  <p className="text-gray-700 leading-relaxed">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-meddical-navy text-white">
        <div className="container-custom">
          <SectionHeader 
            subtitle="Why OrthoPlus"
            title="Why Choose Us?"
            description="We combine medical expertise with genuine care to deliver the best orthopedic outcomes."
            light={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Award size={24} />, title: "Board-Certified Surgeons", desc: "Every surgeon is fellowship-trained and board-certified in orthopedic surgery." },
              { icon: <ShieldCheck size={24} />, title: "Advanced Technology", desc: "Robotic-assisted surgery, 3D imaging, and regenerative medicine capabilities." },
              { icon: <Heart size={24} />, title: "Patient-First Approach", desc: "Personalized treatment plans designed around your lifestyle and recovery goals." },
              { icon: <Clock size={24} />, title: "Rapid Recovery Programs", desc: "Evidence-based protocols to get you back on your feet faster." },
              { icon: <Users size={24} />, title: "Multidisciplinary Team", desc: "Surgeons, physiotherapists, and pain specialists working together." },
              { icon: <CheckCircle2 size={24} />, title: "Proven Track Record", desc: "20,000+ successful surgeries with industry-leading patient satisfaction scores." },
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-meddical-accentBlue/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="text-meddical-accentBlue mb-4">{item.icon}</div>
                <h3 className="text-lg font-serif text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
