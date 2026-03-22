/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow the v0 preview iframe origin for HMR
  experimental: {
    allowedDevOrigins: ['vm-nd5lhrs73nji1au8ynnk30.vusercontent.net'],
  },
  // Ensures images from Supabase or any secure source load correctly
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        hostname: '**.supabase.co', // This allows images from any Supabase project
      },
    ],
  },
};

export default nextConfig;
