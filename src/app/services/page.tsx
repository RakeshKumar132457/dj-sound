'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaMusic, FaGuitar, FaMicrophone, FaCarAlt, FaLightbulb, FaVolumeUp, FaChevronRight } from 'react-icons/fa';

export default function ServicesPage() {
  // Featured services
  const services = [
    {
      id: 'jagran',
      title: 'Jagran DJ Services',
      description: 'Complete sound solutions for jagrans with devotional music and bhajans to create a spiritual atmosphere for your religious event.',
      icon: <FaMusic />,
      image: 'https://placehold.co/800x500',
      features: [
        'High-quality sound systems for clear audio',
        'Extensive collection of devotional songs and bhajans',
        'Experienced operators familiar with jagran flow',
        'Backup power solutions to ensure uninterrupted service',
        'Appropriate lighting setups to enhance the spiritual ambiance'
      ],
      pricing: 'Starting from ₹15,000',
    },
    {
      id: 'satsang',
      title: 'Satsang Sound Systems',
      description: 'Professional audio solutions for satsangs to ensure clear voice projection for spiritual discourses and crystal-clear devotional music.',
      icon: <FaMicrophone />,
      image: 'https://placehold.co/800x500',
      features: [
        'Crystal clear voice amplification for speakers',
        'Balanced sound for both speech and music',
        'Multiple wireless microphones for interactive sessions',
        'Dedicated sound engineer to manage audio levels',
        'Scalable setups for different venue sizes'
      ],
      pricing: 'Starting from ₹12,000',
    },
    {
      id: 'wedding',
      title: 'Wedding DJ Experience',
      description: 'Comprehensive entertainment solutions for weddings, from traditional ceremonies to reception parties, with a perfect blend of music.',
      icon: <FaGuitar />,
      image: 'https://placehold.co/800x500',
      features: [
        'Customized playlists for different wedding events',
        'Traditional Rajasthani folk music for authentic experience',
        'Modern Bollywood and international hits for reception',
        'Professional DJ with experience in wedding events',
        'Coordination with wedding planners for seamless flow'
      ],
      pricing: 'Starting from ₹25,000',
    },
    {
      id: 'baraat',
      title: 'Baraat Mobile DJ',
      description: 'Mobile DJ service specifically designed for baraat processions, bringing the party to the streets with energetic music on the move.',
      icon: <FaCarAlt />,
      image: 'https://placehold.co/800x500',
      features: [
        'Portable high-power sound system mounted on vehicle',
        'Battery backup for continuous operation',
        'Traditional baraat music collection',
        'Wireless microphone for announcements',
        'Coordination with baraat participants'
      ],
      pricing: 'Starting from ₹8,000',
    },
    {
      id: 'equipment',
      title: 'Sound Equipment Rental',
      description: 'Rent professional sound equipment for your events, with or without technical support. Ideal for organizers who have their own music arrangements.',
      icon: <FaVolumeUp />,
      image: 'https://placehold.co/800x500',
      features: [
        'Various packages for different event sizes',
        'Well-maintained, professional-grade equipment',
        'Optional technical support personnel',
        'Delivery, setup, and collection included',
        'Backup equipment for emergency situations'
      ],
      pricing: 'Starting from ₹5,000',
    },
    {
      id: 'lighting',
      title: 'Event Lighting Solutions',
      description: 'Enhance your event atmosphere with our professional lighting setups, from subtle ambient lighting to dynamic party effects.',
      icon: <FaLightbulb />,
      image: 'https://placehold.co/800x500',
      features: [
        'LED par lights for ambient color washes',
        'Moving head lights for dynamic effects',
        'Laser systems for special moments',
        'Programmable light shows synchronized with music',
        'Professional lighting operator included'
      ],
      pricing: 'Starting from ₹7,000',
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-dark/80 z-10"></div>
          <Image
            src="https://placehold.co/1920x600"
            alt="DJ Services"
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
            <h1 className="heading-1 text-white mb-6">Our Services</h1>
            <p className="text-lg">
              Explore our comprehensive range of sound and music services tailored for different events.
              From spiritual gatherings to wedding celebrations, we have the perfect audio solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Navigation */}
      <section className="py-8 bg-light-dark border-b border-gray-200 sticky top-16 z-40 backdrop-blur-md">
        <div className="container-custom">
          <div className="flex overflow-x-auto pb-4 md:pb-0 no-scrollbar">
            <div className="flex space-x-6">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full bg-white hover:bg-primary hover:text-white transition-colors duration-300"
                >
                  <span className="text-primary group-hover:text-white">{service.icon}</span>
                  <span>{service.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id} 
                className="scroll-mt-32"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex flex-col ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } gap-12`}
                >
                  {/* Image */}
                  <div className="w-full lg:w-1/2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={800}
                        height={500}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="w-full lg:w-1/2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary text-2xl">
                        {service.icon}
                      </div>
                      <h2 className="heading-2">{service.title}</h2>
                    </div>
                    
                    <p className="text-gray-700 text-lg mb-6">
                      {service.description}
                    </p>
                    
                    <div className="mb-8">
                      <h3 className="text-xl font-medium text-secondary mb-4">Features:</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <FaChevronRight className="text-primary mt-1 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="bg-primary/10 px-4 py-2 rounded-lg">
                        <span className="text-sm text-gray-700">Pricing</span>
                        <p className="font-semibold text-primary">{service.pricing}</p>
                      </div>
                      
                      <Link href="/contact" className="btn-primary">
                        Book This Service
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Our Booking Process</h2>
            <p className="text-gray-700">
              We make it easy to book our services for your events. Here's how our simple process works.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ProcessStep
              number="01"
              title="Initial Consultation"
              description="Contact us with your event details and requirements."
              index={0}
            />
            <ProcessStep
              number="02"
              title="Customized Quote"
              description="We provide a tailored proposal based on your needs."
              index={1}
            />
            <ProcessStep
              number="03"
              title="Confirmation"
              description="Secure your booking with a deposit payment."
              index={2}
            />
            <ProcessStep
              number="04"
              title="Event Execution"
              description="We arrive, set up, and deliver a perfect experience."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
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
              Find answers to common questions about our services and booking process.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FaqItem
              question="How far in advance should I book your services?"
              answer="We recommend booking at least 2-3 months in advance for wedding events and 1 month for other events to ensure availability, especially during peak season."
              index={0}
            />
            <FaqItem
              question="Do you provide a contract for your services?"
              answer="Yes, we provide a detailed service agreement outlining all aspects of our services, including timing, equipment, and payment terms."
              index={1}
            />
            <FaqItem
              question="What happens if there is a power outage during the event?"
              answer="We come prepared with backup power solutions for most venues to ensure uninterrupted service, especially for critical events like jagrans and weddings."
              index={2}
            />
            <FaqItem
              question="Can we provide our own playlist for the event?"
              answer="Absolutely! We encourage clients to share their music preferences or specific playlists, which we'll integrate with our professional recommendations."
              index={3}
            />
            <FaqItem
              question="How much space do you need for your equipment setup?"
              answer="The space required depends on the service package. Typically, we need about 10x10 feet for standard setups and more for larger events."
              index={4}
            />
            <FaqItem
              question="What is your payment policy?"
              answer="We require a 50% advance booking deposit to secure your date, with the remaining balance due on or before the event day."
              index={5}
            />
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
            <h2 className="heading-2 text-white mb-6">Ready to Book Our Services?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto">
              Contact us today to discuss your event requirements and secure your preferred date.
              Let's create an unforgettable audio experience together!
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-light">
              Get a Free Quote
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

// Process Step Component
const ProcessStep = ({ 
  number, 
  title, 
  description, 
  index 
}: { 
  number: string; 
  title: string; 
  description: string; 
  index: number;
}) => {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {/* Number */}
      <div className="text-7xl font-bold font-display text-primary/10 mb-2">
        {number}
      </div>
      
      {/* Content */}
      <div className="relative">
        <h3 className="text-xl font-semibold text-secondary mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
      
      {/* Connector */}
      {index < 3 && (
        <div className="hidden md:block absolute top-1/3 right-0 w-8 h-0.5 bg-primary/30 transform translate-x-4">
          <div className="absolute right-0 w-2 h-2 rounded-full bg-primary transform -translate-y-0.5"></div>
        </div>
      )}
    </motion.div>
  );
};

// FAQ Item Component
const FaqItem = ({ 
  question, 
  answer, 
  index 
}: { 
  question: string; 
  answer: string; 
  index: number;
}) => {
  return (
    <motion.div
      className="card p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-semibold text-secondary mb-3">{question}</h3>
      <p className="text-gray-700">{answer}</p>
    </motion.div>
  );
};