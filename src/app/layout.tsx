import { Poppins, Montserrat } from 'next/font/google';
import { Metadata } from 'next';
import './globals.css';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '@/context/LanguageContext';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700', '800'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'DJ Ashok - Professional Sound & DJ Services in Jodhpur',
  description: 'DJ Ashok provides premium sound system and DJ services for jagrans, satsangs, marriages and baraat processions in Jodhpur, Rajasthan.',
  keywords: 'DJ Ashok, Jodhpur DJ, wedding DJ, jagran, satsang, baraat DJ, sound system rental Jodhpur, Rajasthan DJ services',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable}`}>
      <body className="font-sans bg-gray-50">
        <LanguageProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}