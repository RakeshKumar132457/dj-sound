'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaPlay, FaCalendarAlt } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with color overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark/70 z-10"></div>
        <Image
          src="https://placehold.co/1920x1080"
          alt="DJ Ashoke"
          layout="fill"
          objectFit="cover"
          quality={100}
          priority
          className="z-0"
        />
      </div>

      {/* Animated sound waves (decorative) */}
      <div className="absolute bottom-0 left-0 w-full h-16 flex justify-center items-end z-10 opacity-40">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1 mx-0.5 bg-primary rounded-t-full"
            animate={{
              height: [
                `${Math.random() * 30 + 10}px`,
                `${Math.random() * 80 + 20}px`,
                `${Math.random() * 30 + 10}px`,
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.05 % 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-custom relative z-20 text-white">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-tight mb-4">
              Elevate Your <span className="text-primary">Events</span> with 
              <br />
              <span className="text-accent">DJ Ashoke</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl mb-8 max-w-2xl">
              Premium sound systems and professional DJ services for jagrans, satsangs, 
              weddings, and all special occasions in Jodhpur, Rajasthan.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/contact" className="btn-primary">
              <FaCalendarAlt /> Book Now
            </Link>
            <motion.button
              className="flex items-center gap-2 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="bg-primary rounded-full p-3 pulse">
                <FaPlay className="ml-0.5" />
              </div>
              <span>Watch Showreel</span>
            </motion.button>
          </motion.div>

          {/* Sound Wave Indicator */}
          <motion.div
            className="absolute right-0 bottom-0 md:bottom-auto flex items-center gap-4 bg-dark-light/80 px-4 py-3 rounded-lg backdrop-blur-sm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="sound-wave">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="text-sm font-medium">Now Playing: Latest DJ Mix</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;