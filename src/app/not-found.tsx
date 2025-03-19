'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { FiHome, FiMusic } from 'react-icons/fi';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mb-8 text-primary-600">
          <FiMusic className="w-20 h-20 mx-auto" />
        </div>
        <h1 className="text-6xl font-display font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">Page Not Found</h2>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          Sorry, we couldn't find the page you're looking for. The music might have taken us to a different stage.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex items-center"
        >
          <FiHome className="mr-2" />
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}