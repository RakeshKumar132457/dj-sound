'use client';

import Link from 'next/link';
import { 
  FaFacebook, 
  FaInstagram, 
  FaYoutube, 
  FaWhatsapp, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaMusic
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-16 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-full p-2">
                <FaMusic className="text-white text-xl" />
              </div>
              <span className="font-display font-bold text-xl">
                DJ <span className="text-primary">Ashoke</span>
              </span>
            </div>
            <p className="text-light-dark mb-4">
              Professional DJ and sound system services for all your special occasions.
              Specializing in jagrans, satsangs, weddings, and mobile DJ services.
            </p>
            <div className="flex space-x-3">
              <SocialLink href="https://facebook.com" icon={<FaFacebook />} />
              <SocialLink href="https://instagram.com" icon={<FaInstagram />} />
              <SocialLink href="https://youtube.com" icon={<FaYoutube />} />
              <SocialLink href="https://wa.me/919876543210" icon={<FaWhatsapp />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <FooterLink href="/" text="Home" />
              <FooterLink href="/about" text="About Us" />
              <FooterLink href="/services" text="Our Services" />
              <FooterLink href="/gallery" text="Gallery" />
              <FooterLink href="/testimonials" text="Testimonials" />
              <FooterLink href="/contact" text="Contact Us" />
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Our Services</h3>
            <ul className="space-y-2">
              <FooterLink href="/services#jagran" text="Jagran DJ Services" />
              <FooterLink href="/services#satsang" text="Satsang Sound Systems" />
              <FooterLink href="/services#wedding" text="Wedding DJ" />
              <FooterLink href="/services#baraat" text="Baraat Music" />
              <FooterLink href="/services#mobile" text="Mobile DJ Services" />
              <FooterLink href="/services#equipment" text="Sound Equipment Rental" />
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary mt-1" />
                <div>
                  <p>+91 98765 43210</p>
                  <p>+91 98765 43211</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1" />
                <p>contact@djashoke.com</p>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1" />
                <p>Jodhpur, Rajasthan, India</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Copyright */}
        <div className="text-center text-light-dark">
          <p>
            &copy; {currentYear} DJ Ashoke. All Rights Reserved. Designed with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

// Helper component for footer links
const FooterLink = ({ href, text }: { href: string; text: string }) => (
  <li>
    <Link 
      href={href}
      className="text-light-dark hover:text-primary transition-colors"
    >
      {text}
    </Link>
  </li>
);

// Helper component for social links
const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-dark-light hover:bg-primary text-white p-2 rounded-full transition-colors"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    {icon}
  </motion.a>
);

export default Footer;