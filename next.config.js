/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Every image lives in /public as a compressed WebP already sized for where it is shown,
    // so the runtime image optimizer is not needed. Turning it off also closes the
    // /_next/image endpoint, which several Next.js 14 security advisories target (see README).
    unoptimized: true,
  },
};

module.exports = nextConfig;
