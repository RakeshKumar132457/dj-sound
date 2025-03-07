'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  href: string;
  isReversed?: boolean;
}

const ServiceCard = ({
  title,
  description,
  icon,
  image,
  href,
  isReversed = false,
}: ServiceCardProps) => {
  return (
    <motion.div
      className={`flex flex-col ${
        isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
      } items-center gap-8 mb-16`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      {/* Image */}
      <div className="w-full md:w-1/2 relative">
        <div className="aspect-[4/3] overflow-hidden rounded-xl relative">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <motion.div
          className={`absolute ${
            isReversed ? '-left-4' : '-right-4'
          } -bottom-4 bg-accent p-4 rounded-full text-secondary text-2xl`}
          whileHover={{ scale: 1.1, rotate: 10 }}
        >
          {icon}
        </motion.div>
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2">
        <h3 className="heading-2 mb-4">{title}</h3>
        <p className="text-gray-700 mb-6">{description}</p>
        <Link href={href} className="btn-outline">
          Learn More
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;