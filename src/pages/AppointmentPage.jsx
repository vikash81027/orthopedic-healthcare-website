import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, FileText, Stethoscope, CheckCircle2 } from 'lucide-react';
import { getDoctors, getServices, createAppointment } from '../api';

const AppointmentPage = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', service_id: '', doctor_id: '', message: ''
  });
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getServices().then(setServices).catch((err) => console.error('Service load error:', err));
    getDoctors().then(setDoctors).catch((err) => console.error('Doctor load error:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const parseTime = (value) => {
    const [time, period] = value.split(' ');
    if (!time || !period) return null;
    let [hours, minutes] = time.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setError('');

    if (!formData.date || !formData.time) {
      setStatus('error');
      setError('Please select both a preferred date and time.');
      return;
    }

    const time = parseTime(formData.time);
    if (!time) {
      setStatus('error');
      setError('Please select a valid time slot.');
      return;
    }

    const appointmentDatetime = new Date(`${formData.date}T${time}:00`).toISOString();

    const payload = {
      patient_name: formData.name,
      email: formData.email,
      phone: formData.phone,
      doctor_id: formData.doctor_id ? Number(formData.doctor_id) : null,
      service_id: formData.service_id ? Number(formData.service_id) : null,
      appointment_datetime: appointmentDatetime,
      notes: `${formData.message || ''}`,
    };

    try {
      await createAppointment(payload);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', date: '', time: '', service_id: '', doctor_id: '', message: '' });
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Failed to submit appointment request.');
    }
  };

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
    "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM"
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-meddical-accentBlue font-bold tracking-widest uppercase mb-3 text-sm">Schedule a Visit</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">Book Appointment</h1>
            <p className="text-gray-300 max-w-xl mx-auto">Schedule your orthopedic consultation with our expert specialists.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="text-2xl font-serif text-meddical-navy mb-2">Request an Appointment</h2>
              <p className="text-gray-600 text-sm mb-8">Fill in the form below and we'll contact you to confirm your booking.</p>

              <form onSubmit={handleSubmit} className="space-y-6" id="appointment-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Full Name *</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm transition-colors" id="input-name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Email Address *</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@email.com" required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm transition-colors" id="input-email" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Phone Number *</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (234) 567-890" required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm transition-colors" id="input-phone" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Preferred Date *</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="date" name="date" value={formData.date} onChange={handleChange} required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm transition-colors" id="input-date" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Preferred Time *</label>
                    <div className="relative">
                      <Clock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select name="time" value={formData.time} onChange={handleChange} required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm appearance-none bg-white transition-colors" id="input-time">
                        <option value="">Select Time</option>
                        {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Choose Service</label>
                    <div className="relative">
                      <Stethoscope size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select name="service_id" value={formData.service_id} onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm appearance-none bg-white transition-colors" id="input-service">
                        <option value="">Select Service</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>{service.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-meddical-navy mb-2">Choose Doctor</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select name="doctor_id" value={formData.doctor_id} onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm appearance-none bg-white transition-colors" id="input-doctor">
                        <option value="">Select Doctor</option>
                        {doctors.map((doctor) => (
                          <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-meddical-navy mb-2">Additional Notes</label>
                  <div className="relative">
                    <FileText size={18} className="absolute left-4 top-4 text-gray-400" />
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={4} placeholder="Describe your symptoms or reason for visit..."
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-meddical-accentBlue focus:ring-1 focus:ring-meddical-accentBlue text-sm resize-none transition-colors" id="input-message" />
                  </div>
                </div>
                <button type="submit" className="w-full md:w-auto bg-meddical-navy text-white font-semibold px-10 py-3.5 rounded-full hover:bg-meddical-accentBlue transition-all duration-300 shadow-lg" id="submit-appointment">
                  Submit Appointment Request
                </button>
                {status === 'success' && (
                  <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                    Appointment request submitted successfully. We will contact you soon.
                  </div>
                )}
                {status === 'error' && (
                  <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    {error}
                  </div>
                )}
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div className="space-y-6" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              {/* Working Hours */}
              <div className="bg-meddical-navy text-white p-8 rounded-2xl">
                <h3 className="text-xl font-serif mb-6 text-white">Working Hours</h3>
                {[
                  ["Monday - Friday", "9:00 AM - 8:00 PM"],
                  ["Saturday", "9:00 AM - 5:00 PM"],
                  ["Sunday", "10:00 AM - 2:00 PM"],
                  ["Emergency", "24/7 Available"],
                ].map(([day, time], i) => (
                  <div key={i} className={`flex justify-between py-3 ${i < 3 ? 'border-b border-white/10' : ''}`}>
                    <span className="text-gray-300 text-sm">{day}</span>
                    <span className={`text-sm font-medium ${i === 3 ? 'text-meddical-accentBlue' : 'text-white'}`}>{time}</span>
                  </div>
                ))}
              </div>

              {/* Quick Info */}
              <div className="bg-meddical-offWhite p-8 rounded-2xl">
                <h3 className="text-xl font-serif text-meddical-navy mb-4">What to Bring</h3>
                <ul className="space-y-3">
                  {["Valid photo ID", "Insurance card", "Previous medical records", "List of current medications", "Previous X-rays or MRI reports"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle2 size={16} className="text-meddical-accentBlue shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency */}
              <div className="bg-gradient-to-br from-meddical-accentBlue to-[#1285c7] text-white p-8 rounded-2xl">
                <h3 className="text-xl font-serif mb-3 text-white">Emergency?</h3>
                <p className="text-white/80 text-sm mb-4">For orthopedic emergencies, call us immediately.</p>
                <a href="tel:18004007400" className="text-2xl font-bold text-white">1-800-400-7400</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppointmentPage;
