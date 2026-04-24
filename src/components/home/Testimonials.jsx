import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { getTestimonials } from '../../api';

const defaultTestimonials = [
  {
    name: "Robert Williams",
    age: 58,
    procedure: "Total Knee Replacement",
    rating: 5,
    text: "After years of chronic knee pain, I finally got my knee replaced at OrthoPlus. Dr. James and his team were phenomenal. Within 3 months, I was walking without a cane. I wish I had done this sooner!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Maria Garcia",
    age: 34,
    procedure: "ACL Reconstruction",
    rating: 5,
    text: "As a competitive soccer player, tearing my ACL was devastating. The sports medicine team at OrthoPlus not only repaired my knee but got me back on the field stronger than ever. The rehab program was top-notch.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "James Thompson",
    age: 45,
    procedure: "Spinal Fusion Surgery",
    rating: 5,
    text: "I suffered from debilitating back pain for over a decade. Dr. Chen performed a minimally invasive spinal fusion that changed my life. The care from consultation to recovery was absolutely world-class.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Linda Chen",
    age: 62,
    procedure: "Hip Replacement",
    rating: 5,
    text: "My hip replacement surgery at OrthoPlus was seamless. The pre-op preparation, the surgery itself, and the post-op care were all exceptional. I'm now hiking again and enjoying life pain-free!",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    getTestimonials()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(data);
        }
      })
      .catch((err) => console.error('Failed to load testimonials', err));
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-meddical-navy relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-meddical-accentBlue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-meddical-lightBlue/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative z-10">
        <SectionHeader 
          subtitle="Patient Stories"
          title="What Our Patients Say"
          description="Real stories from real patients who trusted OrthoPlus with their orthopedic care."
          light={true}
        />

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Patient Image */}
                <div className="shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-meddical-accentBlue/30">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow text-center md:text-left">
                  <Quote className="text-meddical-accentBlue/30 mb-4 mx-auto md:mx-0" size={40} />
                  
                  <p className="text-gray-300 leading-relaxed mb-6 text-lg italic">
                    "{testimonials[currentIndex].text}"
                  </p>

                  {/* Stars */}
                  <div className="flex gap-1 mb-3 justify-center md:justify-start">
                    {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  <h4 className="text-white font-serif text-xl">{testimonials[currentIndex].name}</h4>
                  <p className="text-meddical-accentBlue text-sm font-medium">
                    {testimonials[currentIndex].procedure} • Age {testimonials[currentIndex].age}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-meddical-accentBlue hover:border-meddical-accentBlue transition-colors"
              aria-label="Previous testimonial"
              id="testimonial-prev"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'bg-meddical-accentBlue w-8' : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-meddical-accentBlue hover:border-meddical-accentBlue transition-colors"
              aria-label="Next testimonial"
              id="testimonial-next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
