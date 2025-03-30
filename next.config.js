const i18nConfig = {
  defaultLocale: "en",
  locales: ["en", "hi"],
  localeDetection: true,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: i18nConfig,
  images: {
    domains: ["placeholder.com", "via.placeholder.com", "placehold.co"],
    dangerouslyAllowSVG: true,
  },
};

module.exports = nextConfig;
