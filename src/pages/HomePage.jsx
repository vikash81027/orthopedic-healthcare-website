import React from 'react';
import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import ServicesPreview from '../components/home/ServicesPreview';
import DoctorsPreview from '../components/home/DoctorsPreview';
import Testimonials from '../components/home/Testimonials';
import Stats from '../components/home/Stats';
import News from '../components/home/News';
import CTASection from '../components/home/CTASection';

const HomePage = () => {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Stats />
      <ServicesPreview />
      <DoctorsPreview />
      <Testimonials />
      <News />
      <CTASection />
    </>
  );
};

export default HomePage;
