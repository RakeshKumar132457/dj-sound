'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaMusic, FaHeadphones, FaUsers, FaMedal, FaCheckCircle } from 'react-icons/fa';

export default function AboutPage() {
  // Timeline data
  const timeline = [
    {
      year: '2010',
      title: 'The Beginning',
      description: 'Started with basic equipment, providing sound for local jagrans in Jodhpur.',
    },
    {
      year: '2013',
      title: 'Expanding Services',
      description: 'Added wedding DJ services with a focus on traditional Rajasthani music.',
    },
    {
      year: '2015',
      title: 'Equipment Upgrade',
      description: 'Invested in premium sound equipment to enhance audio quality for all events.',
    },
    {
      year: '2018',
      title: 'Team Growth',
      description: 'Expanded our team to handle multiple events simultaneously across Jodhpur.',
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Embraced digital platforms for music management and event organization.',
    },
    {
      year: '2023',
      title: 'Regional Recognition',
      description: 'Recognized as one of the leading DJ services in Rajasthan for cultural events.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-dark/80 z-10"></div>
          <Image
            src="https://placehold.co/1920x600"
            alt="DJ Ashoke in action"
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
            <h1 className="heading-1 text-white mb-6">About DJ Ashoke</h1>
            <p className="text-lg">
              Get to know the premier DJ and sound service provider in Jodhpur, Rajasthan. 
              With over a decade of experience, we've been creating memorable musical experiences for all types of events.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="heading-2 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-6">
                DJ Ashoke began his journey in 2010 with a passion for music and a vision to provide high-quality sound services for cultural and religious events in Jodhpur. What started as a small venture with basic equipment has now grown into one of the most trusted DJ services in the region.
              </p>
              <p className="text-gray-700 mb-6">
                With deep roots in Rajasthani culture, we understand the musical preferences and audio requirements of different events - from the spiritual atmosphere needed for jagrans and satsangs to the energetic beats required for wedding celebrations.
              </p>
              <p className="text-gray-700">
                Our journey has been defined by continuous improvement, investment in quality equipment, and building a team of skilled professionals who share our passion for creating perfect audio experiences.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="relative">
                <div className="relative z-10 rounded-xl overflow-hidden">
                  <Image
                    src="https://placehold.co/600x500"
                    alt="DJ Ashoke's journey"
                    width={600}
                    height={500}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 z-0 w-full h-full rounded-xl bg-primary/20"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 bg-light-dark">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Our Journey</h2>
            <p className="text-gray-700">
              Explore the key milestones that have shaped DJ Ashoke's growth and evolution over the years.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/30"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  } md:flex-row`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white"></div>
                  
                  {/* Content Box */}
                  <div 
                    className={`w-full md:w-5/12 card p-6 ${
                      index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="bg-primary/10 text-primary font-bold py-1 px-3 rounded-full inline-block mb-3">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-semibold text-secondary mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-6">Why Choose DJ Ashoke?</h2>
            <p className="text-gray-700">
              What makes us the preferred choice for events in Jodhpur and surrounding areas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<FaMusic />}
              title="Extensive Music Collection"
              description="From traditional bhajans to latest hits, we have music for every event and audience."
              index={0}
            />
            <FeatureCard
              icon={<FaHeadphones />}
              title="Quality Equipment"
              description="State-of-the-art sound systems to ensure crystal clear audio for any venue size."
              index={1}
            />
            <FeatureCard
              icon={<FaUsers />}
              title="Experienced Team"
              description="Skilled professionals who understand the nuances of different events."
              index={2}
            />
            <FeatureCard
              icon={<FaMedal />}
              title="Proven Track Record"
              description="Over 300 successful events and countless satisfied clients across Rajasthan."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-20 bg-dark text-white">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 text-white mb-6">Our Professional Equipment</h2>
            <p className="text-white/80">
              We invest in top-quality sound and lighting equipment to deliver exceptional experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <EquipmentCard
              title="Premium Sound Systems"
              image="https://placehold.co/400x300"
              features={[
                "JBL Professional Speakers",
                "Yamaha Powered Mixers",
                "Crown Amplifiers",
                "Sennheiser Wireless Microphones"
              ]}
              index={0}
            />
            <EquipmentCard
              title="DJ Consoles & Controllers"
              image="https://placehold.co/400x300"
              features={[
                "Pioneer DJ Mixers",
                "Numark Controllers",
                "Digital Turntables",
                "Professional Headphones"
              ]}
              index={1}
            />
            <EquipmentCard
              title="Lighting & Effects"
              image="https://placehold.co/400x300"
              features={[
                "Moving Head Lights",
                "LED Par Cans",
                "Laser Systems",
                "Fog Machines"
              ]}
              index={2}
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
            <h2 className="heading-2 text-white mb-6">Ready to Book DJ Ashoke for Your Event?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-3xl mx-auto">
              Contact us today to discuss your requirements and get a customized quote. 
              We're committed to making your event memorable with perfect sound and music.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-light">
              Contact Us Now
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

// Feature Card Component
const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  index 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  index: number;
}) => {
  return (
    <motion.div
      className="card p-6 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="bg-primary/10 w-16 h-16 flex items-center justify-center rounded-full text-primary text-2xl mx-auto mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-secondary mb-3">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </motion.div>
  );
};

// Equipment Card Component
const EquipmentCard = ({ 
  title, 
  image, 
  features, 
  index 
}: { 
  title: string; 
  image: string; 
  features: string[]; 
  index: number; 
}) => {
  return (
    <motion.div
      className="bg-dark-light rounded-xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="relative h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <ul className="space-y-2">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
              <span className="text-white/80">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};