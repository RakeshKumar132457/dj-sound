'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCard from '@/components/TestimonialCard';
import { FaMusic, FaGuitar, FaMicrophone, FaUserFriends, FaArrowRight, FaStar } from 'react-icons/fa';

export default function Home() {
  // Services data
  const services = [
    {
      title: 'Jagran DJ Services',
      description: 'Premium sound systems for jagrans with devotional music, bhajans, and religious songs to create a spiritual atmosphere for your religious event.',
      icon: <FaMusic />,
      image: 'https://placehold.co/640x480',
      href: '/services#jagran',
    },
    {
      title: 'Satsang Sound Systems',
      description: 'High-quality audio solutions for satsangs to ensure clear voice projection for spiritual discourses and crystal-clear devotional music.',
      icon: <FaMicrophone />,
      image: 'https://placehold.co/640x480',
      href: '/services#satsang',
    },
    {
      title: 'Wedding DJ Experience',
      description: 'Complete wedding entertainment solutions, from baraat processions to reception parties, with a perfect blend of traditional and modern music.',
      icon: <FaGuitar />,
      image: 'https://placehold.co/640x480',
      href: '/services#wedding',
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      content: "DJ Ashoke provided exceptional services for our family jagran. The sound quality was perfect, and his collection of devotional songs was impressive. Everyone appreciated the spiritual atmosphere created.",
      author: "Ramesh Sharma",
      role: "Event Organizer",
      eventType: "Jagran",
    },
    {
      content: "We hired DJ Ashoke for our daughter's wedding, and it was the best decision. From baraat to reception, the music was perfect. His mobile DJ setup for the baraat procession was exceptional!",
      author: "Sunita Patel",
      role: "Parent of the Bride",
      eventType: "Wedding",
    },
    {
      content: "The sound system provided for our satsang was excellent. Clear voice projection for the spiritual discourse and perfect sound quality for the bhajans. Highly recommended!",
      author: "Prakash Joshi",
      role: "Satsang Coordinator",
      eventType: "Satsang",
    },
  ];

  return (
    <>
      <HeroSection />

      {/* About Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="relative">
                <div className="relative z-10 rounded-xl overflow-hidden">
                  <Image
                    src="https://placehold.co/600x600"
                    alt="DJ Ashoke"
                    width={600}
                    height={600}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 z-0 w-full h-full rounded-xl bg-primary/20"></div>
                
                <div className="absolute top-6 -right-6 bg-white py-2 px-4 rounded-lg shadow-lg">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-accent text-xl" />
                    ))}
                  </div>
                  <p className="text-sm font-medium mt-1">300+ Satisfied Clients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="heading-2 mb-6">
                Crafting Memorable <span className="text-primary">Musical Experiences</span> Since 2010
              </h2>
              <p className="text-gray-700 mb-6">
                DJ Ashoke is Jodhpur's premier sound and music service provider, specializing in jagrans, satsangs, weddings, and various cultural events. With over a decade of experience, we understand the unique audio requirements of different occasions.
              </p>
              <p className="text-gray-700 mb-8">
                Our commitment to quality, extensive music collection, and state-of-the-art sound equipment ensure that your event receives the perfect audio atmosphere it deserves.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <FaMusic className="text-primary" />
                  </div>
                  <span className="font-medium">Premium Sound Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <FaUserFriends className="text-primary" />
                  </div>
                  <span className="font-medium">Professional Team</span>
                </div>
              </div>
              
              <Link href="/about" className="btn-primary">
                Learn More About Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Our Premium DJ Services</h2>
            <p className="text-gray-700">
              We offer a variety of specialized sound and music services tailored to different events. From religious gatherings to wedding celebrations, we have the perfect audio solution for your needs.
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
                isReversed={index % 2 !== 0}
              />
            ))}
          </div>

          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/services" className="btn-outline">
              View All Services <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold font-display">10+</h3>
              <p className="text-white/80 mt-2">Years Experience</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold font-display">300+</h3>
              <p className="text-white/80 mt-2">Events Completed</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold font-display">5K+</h3>
              <p className="text-white/80 mt-2">Happy Clients</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold font-display">20+</h3>
              <p className="text-white/80 mt-2">Equipment Sets</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">What Our Clients Say</h2>
            <p className="text-gray-700">
              Don't just take our word for it. Hear what our satisfied clients have to say about our services for different types of events.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/testimonials" className="btn-outline">
              Read More Testimonials <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-1 text-white mb-6">
                Ready to Make Your Event <span className="text-accent">Unforgettable</span>?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Contact us today to discuss your event needs and get a personalized quotation. 
                We'll help you create the perfect audio atmosphere for your special occasion.
              </p>
              <Link href="/contact" className="btn-primary bg-accent text-secondary hover:bg-accent-dark">
                Book Your Event Now
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="hidden md:block"
            >
              <div className="relative">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <Image 
                    src="https://placehold.co/600x600" 
                    alt="DJ Setup" 
                    width={600}
                    height={600}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 z-0 w-full h-full rounded-xl bg-primary/30"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}