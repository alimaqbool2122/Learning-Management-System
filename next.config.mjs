/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  allowedDevOrigins: ['192.168.10.5', '192.168.10.5:3000', 'localhost:3000'],
};

export default nextConfig;
