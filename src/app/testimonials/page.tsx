'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import TestimonialCard from '@/components/TestimonialCard';
import { FaStar, FaQuoteRight } from 'react-icons/fa';

export default function TestimonialsPage() {
  // Testimonials data
  const testimonials = [
    {
      content: "DJ Ashoke provided exceptional services for our family jagran. The sound quality was perfect, and his collection of devotional songs was impressive. Everyone appreciated the spiritual atmosphere created. The team was professional and handled everything smoothly.",
      author: "Ramesh Sharma",
      role: "Jagran Organizer",
      eventType: "Jagran",
    },
    {
      content: "We hired DJ Ashoke for our daughter's wedding, and it was the best decision. From baraat to reception, the music was perfect. His mobile DJ setup for the baraat procession was exceptional! Our guests were dancing all night.",
      author: "Sunita Patel",
      role: "Parent of the Bride",
      eventType: "Wedding",
    },
    {
      content: "The sound system provided for our satsang was excellent. Clear voice projection for the spiritual discourse and perfect sound quality for the bhajans. Highly recommended for any spiritual gathering!",
      author: "Prakash Joshi",
      role: "Satsang Coordinator",
      eventType: "Satsang",
    },
    {
      content: "DJ Ashoke's baraat DJ service was phenomenal! The energy they brought to our son's wedding procession made it truly memorable. Their battery-powered setup worked flawlessly throughout the procession.",
      author: "Vijay Singh",
      role: "Father of the Groom",
      eventType: "Baraat",
    },
    {
      content: "We've used DJ Ashoke's services for multiple events over the years. Their consistency in delivering quality sound and music is remarkable. They understand the vibe of every event and adjust accordingly.",
      author: "Kavita Mehta",
      role: "Event Planner",
      eventType: "Multiple Events",
    },
    {
      content: "The lighting and sound setup for our daughter's engagement ceremony was beautiful and classy. DJ Ashoke's team understood exactly what we wanted and delivered it perfectly.",
      author: "Rajesh Gupta",
      role: "Parent",
      eventType: "Engagement",
    },
    {
      content: "Our corporate event needed a professional sound setup, and DJ Ashoke delivered exactly what we needed. The audio was crystal clear for our speakers, and the background music during breaks was perfectly balanced.",
      author: "Anil Kumar",
      role: "Business Owner",
      eventType: "Corporate Event",
    },
    {
      content: "We rented sound equipment for our small community event, and the quality was excellent. The team helped with setup and gave us a quick tutorial on operating the system. Highly professional service!",
      author: "Deepak Sharma",
      role: "Community Leader",
      eventType: "Equipment Rental",
    },
    {
      content: "The satsang we organized needed special attention to acoustics due to the venue size. DJ Ashoke's team did a site visit beforehand and customized the setup perfectly. Everyone could hear clearly.",
      author: "Meena Kumari",
      role: "Satsang Organizer",
      eventType: "Satsang",
    }
  ];

  // Featured testimonial
  const featuredTestimonial = {
    content: "Working with DJ Ashoke for our wedding festivities was an absolute delight. From our first meeting, he understood the blend of traditional and modern music we wanted. His team managed the sound for our traditional ceremonies during the day and transformed the venue into an energetic party atmosphere for the reception. The baraat procession was the highlight—the mobile DJ setup kept everyone dancing all the way to the venue! Five years later, our family still talks about how perfect the music was.",
    author: "Priya & Rahul Sharma",
    image: "https://placehold.co/120x120",
    eventType: "Wedding",
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-dark/80 z-10"></div>
          <Image
            src="https://placehold.co/1920x600"
            alt="DJ Ashoke Testimonials"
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
            <h1 className="heading-1 text-white mb-6">Client Testimonials</h1>
            <p className="text-lg">
              Don't just take our word for it. Here's what our clients have to say about our DJ and sound services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md overflow-hidden max-w-4xl mx-auto"
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-start mb-8">
                <FaQuoteRight className="text-5xl text-primary/10" />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-accent" />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 text-lg md:text-xl italic mb-8">
                "{featuredTestimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={featuredTestimonial.image}
                    alt={featuredTestimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-xl text-secondary">{featuredTestimonial.author}</h4>
                  <span className="text-sm font-medium px-3 py-1 bg-accent/20 text-secondary rounded-full">
                    {featuredTestimonial.eventType}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="heading-2 mb-6">What Our Clients Say</h2>
            <p className="text-gray-700">
              We've had the privilege of working with hundreds of clients for various events.
              Here are some of their experiences with our services.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard
              number="98%"
              label="Client Satisfaction"
              index={0}
            />
            <StatCard
              number="300+"
              label="Events Completed"
              index={1}
            />
            <StatCard
              number="10+"
              label="Years of Experience"
              index={2}
            />
            <StatCard
              number="85%"
              label="Repeat Clients"
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Leave a Review Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="bg-light-dark rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 md:p-12 flex flex-col justify-center"
              >
                <h2 className="heading-2 mb-6">Share Your Experience</h2>
                <p className="text-gray-700 mb-8">
                  Have you used our services? We'd love to hear about your experience. 
                  Your feedback helps us improve and helps others make informed decisions.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://g.page/review" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Leave a Google Review
                  </a>
                  <Link href="/contact" className="btn-outline">
                    Contact Us Directly
                  </Link>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative h-64 md:h-auto"
              >
                <Image
                  src="https://placehold.co/800x600"
                  alt="Happy clients"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 text-white mb-6">Ready to Create Your Own Success Story?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto">
              Join our growing list of satisfied clients. Contact us today to discuss your event
              and let us help you create an unforgettable experience.
            </p>
            <Link href="/contact" className="btn-primary bg-accent text-secondary hover:bg-accent-dark">
              Book Your Event Now
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

// Stat Card Component
const StatCard = ({ 
  number, 
  label, 
  index 
}: { 
  number: string; 
  label: string; 
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <h3 className="text-4xl font-bold font-display">{number}</h3>
      <p className="text-white/80 mt-2">{label}</p>
    </motion.div>
  );
};