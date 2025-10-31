/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true, // optional but recommended
  images: {
    domains: ["calgaryuae.com"], // add any external image host here
    formats: ["image/avif", "image/webp"], // serve AVIF/WebP automatically
  },
};

export default nextConfig;

