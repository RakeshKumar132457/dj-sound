/**
 * Format a date string to a readable format
 * @param dateString Date string in any valid format
 * @returns Formatted date string (e.g., "January 1, 2023")
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Truncate a string to a specified length
 * @param str String to truncate
 * @param length Maximum length
 * @returns Truncated string with ellipsis if needed
 */
export const truncateText = (str: string, length: number): string => {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};

/**
 * Create SEO friendly URL slugs
 * @param text Text to slugify
 * @returns URL-friendly slug
 */
export const slugify = (text: string): string => {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

/**
 * Scroll to a section with an ID
 * @param id Element ID without the # character
 */
export const scrollToSection = (id: string): void => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/**
 * Get a random item from an array
 * @param array Array of items
 * @returns Random item from the array
 */
export const getRandomItem = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Check if an element is in viewport
 * @param el Element to check
 * @param offset Offset value (default: 0)
 * @returns Boolean indicating if the element is in viewport
 */
export const isInViewport = (el: HTMLElement, offset = 0): boolean => {
  if (!el) return false;
  
  const rect = el.getBoundingClientRect();
  
  return (
    rect.top + offset < (window.innerHeight || document.documentElement.clientHeight) &&
    rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
    rect.bottom > 0 &&
    rect.right > 0
  );
};

/**
 * Format price in Indian Rupees
 * @param amount Amount to format
 * @returns Formatted price string (e.g., "₹15,000")
 */
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Add schema markup for a local business (for SEO)
 */
export const getLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'DJ Ashoke',
    description: 'Professional DJ and sound system services for jagrans, satsangs, weddings, and events in Jodhpur, Rajasthan.',
    url: 'https://djashoke.com',
    telephone: '+919876543210',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main Street',
      addressLocality: 'Jodhpur',
      addressRegion: 'Rajasthan',
      postalCode: '342001',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '26.2389',
      longitude: '73.0243',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '10:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/djashoke',
      'https://www.instagram.com/djashoke',
      'https://www.youtube.com/djashoke',
    ],
  };
};