import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { submitContact } from '../api';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setError('');

    try {
      await submitContact(formData);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Unable to send message.');
    }
  };

  const contactInfo = [
    { icon: <Phone size={22} />, title: "Call Us", lines: ["(237) 681-812-255", "(237) 666-331-894"] },
    { icon: <Mail size={22} />, title: "Email Us", lines: ["contact@orthoplus.com", "info@orthoplus.com"] },
    { icon: <MapPin size={22} />, title: "Visit Us", lines: ["0123 Some Place,", "Some Country, 12345"] },
    { icon: <Clock size={22} />, title: "Working Hours", lines: ["Mon-Fri: 9AM - 8PM", "Sat: 9AM - 5PM"] },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Get In Touch</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">Contact Us</h1>
            <p className="text-gray-300 max-w-xl mx-auto">Have questions? We'd love to hear from you. Reach out to us anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 relative z-10">
            {contactInfo.map((info, index) => (
              <motion.div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center border border-gray-100 hover:border-meddical-lightBlue transition-colors"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-meddical-offWhite flex items-center justify-center text-meddical-accentBlue">
                  {info.icon}
                </div>
                <h3 className="font-serif text-meddical-navy mb-2">{info.title}</h3>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-gray-600 text-sm">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding bg-meddical-offWhite">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Send a Message</p>
              <h2 className="text-3xl font-serif text-meddical-navy mb-6">We'd Love to Hear From You</h2>

              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Your Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm bg-white transition-colors" id="contact-name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Your Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@email.com" required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm bg-white transition-colors" id="contact-email" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-meddical-navy mb-2">Subject *</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we help?" required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm bg-white transition-colors" id="contact-subject" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-meddical-navy mb-2">Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Write your message..." required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm bg-white resize-none transition-colors" id="contact-message" />
                </div>
                <button type="submit" className="inline-flex items-center gap-2 bg-meddical-navy text-white font-semibold px-8 py-3.5 rounded-full hover:bg-meddical-accentBlue transition-all duration-300 shadow-lg" id="contact-submit">
                  <Send size={18} /> Send Message
                </button>
              </form>
              {status === 'success' && (
                <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              {status === 'error' && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  {error}
                </div>
              )}
            </motion.div>

            {/* Map */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Our Location</p>
              <h2 className="text-3xl font-serif text-meddical-navy mb-6">Find Us On The Map</h2>
              <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-[calc(100%-80px)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d-122.4194154!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e2857993%3A0xb1ef825a9c28e3e4!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="OrthoPlus Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
