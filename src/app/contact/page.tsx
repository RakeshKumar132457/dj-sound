'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import PageHeader from '@/components/common/PageHeader';
import { FiPhone, FiMail, FiMapPin, FiCheck } from 'react-icons/fi';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function ContactPage() {
  const { t } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    message: '',
  });
  
  // Initialize AOS animation library
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to your backend or email service
    console.log('Form submitted:', formData);
    
    // Simulate successful submission
    setTimeout(() => {
      setFormSubmitted(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: '',
        eventDate: '',
        message: '',
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormSubmitted(false);
      }, 5000);
    }, 1000);
  };

  return (
    <div className="pt-16">
      {/* Page Header */}
      <PageHeader
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
        bgImage="https://placehold.co/1920x600"
      />
      
      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div data-aos="fade-right">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold mb-6">Get a Free Quote</h2>
                
                {formSubmitted ? (
                  <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-center mb-6">
                    <FiCheck className="w-6 h-6 mr-2" />
                    <span>Thank you! Your message has been sent successfully. We will contact you shortly.</span>
                  </div>
                ) : null}
                
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 mb-2">
                        {t('contact.name')}*
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-2">
                        {t('contact.phone')}*
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      {t('contact.email')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="eventType" className="block text-gray-700 mb-2">
                        {t('contact.eventType')}*
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        required
                        className="input-field"
                      >
                        <option value="">Select Event Type</option>
                        <option value="jagran">Jagran</option>
                        <option value="satsang">Satsang</option>
                        <option value="wedding">Wedding</option>
                        <option value="baraat">Baraat</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eventDate" className="block text-gray-700 mb-2">
                        {t('contact.eventDate')}*
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-700 mb-2">
                      {t('contact.message')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  
                  <button type="submit" className="btn-primary w-full">
                    {t('contact.submit')}
                  </button>
                </form>
              </div>
            </div>
            
            {/* Contact Info */}
            <div data-aos="fade-left">
              <div className="bg-primary-50 rounded-xl p-8 h-full">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="bg-primary-100 p-3 rounded-full text-primary-600 mr-4">
                      <FiMapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Our Location</h3>
                      <p className="text-gray-700">
                        123 Main Street, Jodhpur, Rajasthan, 342001
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary-100 p-3 rounded-full text-primary-600 mr-4">
                      <FiPhone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{t('contact.callUs')}</h3>
                      <p className="text-gray-700">
                        <a href="tel:+919876543210" className="hover:text-primary-600">
                          +91 98765 43210
                        </a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary-100 p-3 rounded-full text-primary-600 mr-4">
                      <FiMail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                      <p className="text-gray-700">
                        <a href="mailto:info@djashok.com" className="hover:text-primary-600">
                          info@djashok.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <h3 className="font-semibold text-lg mb-4">Business Hours</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>9:00 AM - 8:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Saturday:</span>
                      <span>10:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Sunday:</span>
                      <span>Closed (By Appointment)</span>
                    </li>
                  </ul>
                </div>
                
                <div className="mt-12">
                  <h3 className="font-semibold text-lg mb-4">Service Areas</h3>
                  <p className="text-gray-700 mb-4">
                    We provide our services in Jodhpur and surrounding areas within 100km radius.
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-gray-700">
                    <li>Jodhpur</li>
                    <li>Pali</li>
                    <li>Barmer</li>
                    <li>Jaisalmer</li>
                    <li>Nagaur</li>
                    <li>Ajmer</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="rounded-xl overflow-hidden shadow-md" data-aos="fade-up">
            <div className="relative h-96 w-full">
              {/* You would integrate an actual map here */}
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <p className="text-gray-500">Google Maps Embed Would Go Here</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}