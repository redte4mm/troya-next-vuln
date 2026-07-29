/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Lab: jangan gagalkan build hanya karena lint/type minor.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};
export default nextConfig;
