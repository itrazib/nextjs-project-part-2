/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'themealdb.com',
        pathname: '/images/media/meals/**',
        search: '',
      },
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        pathname: '/api/portraits/**',
        search: '',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
