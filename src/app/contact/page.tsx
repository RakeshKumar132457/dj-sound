'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ContactForm from '@/components/ContactForm';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock, FaMusic } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-dark/80 z-10"></div>
          <Image
            src="https://placehold.co/1920x600"
            alt="Contact DJ Ashoke"
            layout="fill"
            objectFit="cover"
            className="z-0"
          />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h1 className="heading-1 text-white mb-6">Contact Us</h1>
            <p className="text-lg">
              Get in touch with DJ Ashoke for your next event. We're here to help you 
              create the perfect audio experience for any occasion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-2 mb-8">Get In Touch</h2>
              
              <div className="space-y-8 mb-12">
                <ContactInfoItem
                  icon={<FaPhone />}
                  title="Phone Number"
                  content={[
                    '+91 98765 43210',
                    '+91 98765 43211'
                  ]}
                  actionText="Call Now"
                  actionLink="tel:+919876543210"
                />
                
                <ContactInfoItem
                  icon={<FaWhatsapp />}
                  title="WhatsApp"
                  content={[
                    'Send us a message on WhatsApp for quick responses.',
                    'Available 9am-9pm daily'
                  ]}
                  actionText="WhatsApp Us"
                  actionLink="https://wa.me/919876543210"
                />
                
                <ContactInfoItem
                  icon={<FaEnvelope />}
                  title="Email Address"
                  content={[
                    'contact@djashoke.com',
                    'bookings@djashoke.com'
                  ]}
                  actionText="Send Email"
                  actionLink="mailto:contact@djashoke.com"
                />
                
                <ContactInfoItem
                  icon={<FaMapMarkerAlt />}
                  title="Location"
                  content={[
                    'DJ Ashoke Sound Services,',
                    'Jodhpur, Rajasthan, India'
                  ]}
                  actionText="Get Directions"
                  actionLink="https://maps.google.com"
                />
                
                <ContactInfoItem
                  icon={<FaClock />}
                  title="Business Hours"
                  content={[
                    'Monday - Saturday: 9:00 AM - 8:00 PM',
                    'Sunday: 10:00 AM - 6:00 PM'
                  ]}
                />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-secondary mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gray-100 hover:bg-primary hover:text-white transition-colors p-3 rounded-full"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </a>
                  
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gray-100 hover:bg-primary hover:text-white transition-colors p-3 rounded-full"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                    </svg>
                  </a>
                  
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gray-100 hover:bg-primary hover:text-white transition-colors p-3 rounded-full"
                    aria-label="YouTube"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-700">
              Find quick answers to common questions about booking and our services.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <FaqItem
                question="How far in advance should I book your services?"
                answer="We recommend booking at least 2-3 months in advance for wedding events and 1 month for other events to ensure availability, especially during peak season (October-February)."
              />
              
              <FaqItem
                question="What areas do you serve in Rajasthan?"
                answer="We primarily serve Jodhpur and surrounding areas within a 100km radius. For events beyond this area, additional travel charges may apply."
              />
              
              <FaqItem
                question="What is your booking and payment process?"
                answer="To secure your date, we require a signed agreement and a 50% advance payment. The remaining balance is due on or before the event day."
              />
              
              <FaqItem
                question="Do you provide backup equipment?"
                answer="Yes, we always come prepared with backup equipment for all critical components to ensure uninterrupted service throughout your event."
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Find Us</h2>
            <p className="text-gray-700">
              Visit our office in Jodhpur to discuss your event requirements in person.
            </p>
          </motion.div>

          <div className="bg-white rounded-xl overflow-hidden shadow-md">
            <div className="aspect-[16/9] w-full relative">
              <Image
                src="https://placehold.co/1200x675"
                alt="Map location"
                layout="fill"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary text-white p-4 rounded-full animate-bounce">
                  <FaMapMarkerAlt className="text-2xl" />
                </div>
              </div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-secondary mb-2">DJ Ashoke Sound Services</h3>
              <p className="text-gray-700 mb-4">123 Main Street, Jodhpur, Rajasthan, India</p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline inline-flex"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-6">
              <div className="bg-white rounded-full p-4">
                <FaMusic className="text-3xl text-primary" />
              </div>
            </div>
            <h2 className="heading-2 text-white mb-6">Let's Make Your Event Memorable</h2>
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto">
              Ready to create an unforgettable audio experience for your event?
              Contact us today to discuss your requirements and get a free quote.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+919876543210" className="btn-primary bg-white text-primary hover:bg-light">
                Call: +91 98765 43210
              </a>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

// Contact Info Item Component
const ContactInfoItem = ({ 
  icon, 
  title, 
  content, 
  actionText, 
  actionLink 
}: { 
  icon: React.ReactNode; 
  title: string; 
  content: string[]; 
  actionText?: string; 
  actionLink?: string; 
}) => {
  return (
    <div className="flex gap-4">
      <div className="bg-primary/10 text-primary p-3 rounded-full h-fit">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-secondary mb-1">{title}</h3>
        {content.map((item, index) => (
          <p key={index} className="text-gray-700">{item}</p>
        ))}
        {actionText && actionLink && (
          <a 
            href={actionLink} 
            target={actionLink.startsWith('http') ? '_blank' : undefined}
            rel={actionLink.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-block mt-2 text-primary font-medium hover:underline"
          >
            {actionText} →
          </a>
        )}
      </div>
    </div>
  );
};

// FAQ Item Component
const FaqItem = ({ 
  question, 
  answer 
}: { 
  question: string; 
  answer: string; 
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-secondary mb-3">{question}</h3>
      <p className="text-gray-700">{answer}</p>
    </div>
  );
};