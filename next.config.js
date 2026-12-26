/** @type {import('next').NextConfig} */
const isPagesExport = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  ...(isPagesExport
    ? {
        output: "export",
        trailingSlash: true,
        basePath,
        assetPrefix: basePath ? `${basePath}/` : undefined,
      }
    : {}),
  images: {
    unoptimized: isPagesExport,
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
