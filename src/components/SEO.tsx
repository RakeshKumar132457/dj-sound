'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { getLocalBusinessSchema } from '@/utils/helpers';

interface SEOProps {
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: string;
}

const SEO = ({ 
  title = 'DJ Ashoke | Professional Sound & Music Services in Jodhpur',
  description = 'Professional DJ and sound system services for jagrans, satsangs, weddings, and events in Jodhpur, Rajasthan.',
  ogImage = 'https://placehold.co/1200x630',
  ogType = 'website'
}: SEOProps) => {
  const pathname = usePathname();
  const baseUrl = 'https://djashoke.com'; // Replace with actual domain when live
  const currentUrl = `${baseUrl}${pathname}`;
  
  // Create Schema.org markup
  const localBusinessSchema = getLocalBusinessSchema();
  const schemaJSON = JSON.stringify(localBusinessSchema);
  
  return (
    <>
      {/* Page Title and Meta */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="DJ Ashoke" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      <meta name="description" content={description} />
      <meta name="keywords" content="DJ Ashoke, Jodhpur DJ, wedding DJ, jagran DJ, satsang DJ, sound system Jodhpur, mobile DJ Rajasthan" />
      <meta name="author" content="DJ Ashoke" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      <link rel="canonical" href={currentUrl} />
      
      {/* Schema.org */}
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJSON }}
      />
    </>
  );
};

export default SEO;