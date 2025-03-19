'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// English translations
const enTranslations = {
  // Navigation
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.gallery': 'Gallery',
  'nav.equipment': 'Equipment',
  'nav.testimonials': 'Testimonials',
  'nav.contact': 'Contact',
  
  // Hero Section
  'hero.title': 'DJ Ashok - Premium Sound & DJ Services',
  'hero.subtitle': 'Bringing Life to Your Events in Jodhpur',
  'hero.cta': 'Book Now',
  'hero.learnMore': 'Learn More',
  
  // Services
  'services.title': 'Our Services',
  'services.subtitle': 'Professional Sound & DJ Services for All Occasions',
  
  'services.jagran.title': 'Jagran Services',
  'services.jagran.description': 'Complete sound system setup for religious jagran events with professional management and high-quality equipment.',
  
  'services.satsang.title': 'Satsang Systems',
  'services.satsang.description': 'Premium sound arrangements for spiritual gatherings with clear vocals and ambient music support.',
  
  'services.wedding.title': 'Wedding DJ',
  'services.wedding.description': 'Full entertainment package for weddings including DJ, sound, and lighting to make your special day memorable.',
  
  'services.mobile.title': 'Mobile DJ & Baraat',
  'services.mobile.description': 'Mobile sound system mounted on vehicles for baraat processions with energetic music to set the mood.',
  
  // About
  'about.title': 'About DJ Ashok',
  'about.description': 'With over 10 years of experience, DJ Ashok has been providing top-quality sound and DJ services across Jodhpur and surrounding areas. Specializing in traditional and modern events, we understand the cultural significance of each occasion and deliver services that exceed expectations.',
  'about.experience': 'Years Experience',
  'about.events': 'Events Completed',
  'about.clients': 'Happy Clients',
  
  // Gallery
  'gallery.title': 'Event Gallery',
  'gallery.subtitle': 'Memories from Our Past Events',
  
  // Equipment
  'equipment.title': 'Our Equipment',
  'equipment.subtitle': 'Professional Grade Sound & Lighting Systems',
  'equipment.description': 'We use only the highest quality equipment to ensure perfect sound and ambiance for your events.',
  
  // Testimonials
  'testimonials.title': 'Client Testimonials',
  'testimonials.subtitle': 'What Our Customers Say',
  
  // Contact
  'contact.title': 'Book Your Event',
  'contact.subtitle': 'Get in Touch With Us',
  'contact.name': 'Your Name',
  'contact.phone': 'Phone Number',
  'contact.email': 'Email Address',
  'contact.eventType': 'Event Type',
  'contact.eventDate': 'Event Date',
  'contact.message': 'Additional Details',
  'contact.submit': 'Send Inquiry',
  'contact.address': 'Jodhpur, Rajasthan',
  'contact.callUs': 'Call Us',
  
  // Footer
  'footer.rights': 'All Rights Reserved',
  'footer.services': 'Services',
  'footer.contact': 'Contact Info',
  'footer.social': 'Follow Us',
};

// Hindi translations
const hiTranslations = {
  // Navigation
  'nav.home': 'होम',
  'nav.services': 'सेवाएं',
  'nav.gallery': 'गैलरी',
  'nav.equipment': 'उपकरण',
  'nav.testimonials': 'प्रशंसापत्र',
  'nav.contact': 'संपर्क',
  
  // Hero Section
  'hero.title': 'डीजे अशोक - प्रीमियम साउंड और डीजे सेवाएं',
  'hero.subtitle': 'जोधपुर में आपके कार्यक्रमों को जीवंत बनाना',
  'hero.cta': 'अभी बुक करें',
  'hero.learnMore': 'और जानें',
  
  // Services
  'services.title': 'हमारी सेवाएं',
  'services.subtitle': 'सभी अवसरों के लिए पेशेवर साउंड और डीजे सेवाएं',
  
  'services.jagran.title': 'जागरण सेवाएं',
  'services.jagran.description': 'धार्मिक जागरण कार्यक्रमों के लिए पेशेवर प्रबंधन और उच्च-गुणवत्ता वाले उपकरणों के साथ पूर्ण साउंड सिस्टम सेटअप।',
  
  'services.satsang.title': 'सत्संग सिस्टम',
  'services.satsang.description': 'आध्यात्मिक सभाओं के लिए स्पष्ट आवाज और वातावरण संगीत समर्थन के साथ प्रीमियम साउंड व्यवस्था।',
  
  'services.wedding.title': 'शादी डीजे',
  'services.wedding.description': 'शादियों के लिए डीजे, साउंड और लाइटिंग सहित पूर्ण मनोरंजन पैकेज, जो आपके विशेष दिन को यादगार बनाता है।',
  
  'services.mobile.title': 'मोबाइल डीजे और बारात',
  'services.mobile.description': 'बारात जुलूस के लिए वाहनों पर लगे मोबाइल साउंड सिस्टम, जो ऊर्जावान संगीत के साथ माहौल बनाते हैं।',
  
  // About
  'about.title': 'डीजे अशोक के बारे में',
  'about.description': '10 साल से अधिक के अनुभव के साथ, डीजे अशोक जोधपुर और आसपास के क्षेत्रों में उच्च-गुणवत्ता वाली साउंड और डीजे सेवाएं प्रदान कर रहे हैं। पारंपरिक और आधुनिक कार्यक्रमों में विशेषज्ञता रखते हुए, हम प्रत्येक अवसर के सांस्कृतिक महत्व को समझते हैं और अपेक्षाओं से अधिक सेवाएं प्रदान करते हैं।',
  'about.experience': 'वर्षों का अनुभव',
  'about.events': 'पूर्ण किए गए कार्यक्रम',
  'about.clients': 'खुश ग्राहक',
  
  // Gallery
  'gallery.title': 'कार्यक्रम गैलरी',
  'gallery.subtitle': 'हमारे पिछले कार्यक्रमों की यादें',
  
  // Equipment
  'equipment.title': 'हमारे उपकरण',
  'equipment.subtitle': 'पेशेवर ग्रेड साउंड और लाइटिंग सिस्टम',
  'equipment.description': 'हम आपके कार्यक्रमों के लिए सही आवाज और माहौल सुनिश्चित करने के लिए केवल उच्चतम गुणवत्ता वाले उपकरण का उपयोग करते हैं।',
  
  // Testimonials
  'testimonials.title': 'ग्राहक प्रशंसापत्र',
  'testimonials.subtitle': 'हमारे ग्राहक क्या कहते हैं',
  
  // Contact
  'contact.title': 'अपना कार्यक्रम बुक करें',
  'contact.subtitle': 'हमसे संपर्क करें',
  'contact.name': 'आपका नाम',
  'contact.phone': 'फोन नंबर',
  'contact.email': 'ईमेल पता',
  'contact.eventType': 'कार्यक्रम का प्रकार',
  'contact.eventDate': 'कार्यक्रम की तिथि',
  'contact.message': 'अतिरिक्त विवरण',
  'contact.submit': 'पूछताछ भेजें',
  'contact.address': 'जोधपुर, राजस्थान',
  'contact.callUs': 'हमें कॉल करें',
  
  // Footer
  'footer.rights': 'सर्वाधिकार सुरक्षित',
  'footer.services': 'सेवाएं',
  'footer.contact': 'संपर्क जानकारी',
  'footer.social': 'हमें फॉलो करें',
};

// Create the context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Provider component
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  
  // Load language preference from localStorage on client side
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'hi')) {
      setLanguage(savedLanguage);
    }
  }, []);
  
  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);
  
  // Translation function
  const t = (key: string): string => {
    const translations = language === 'en' ? enTranslations : hiTranslations;
    return translations[key as keyof typeof translations] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};