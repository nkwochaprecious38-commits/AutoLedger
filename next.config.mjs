import path from 'path';
import { fileURLToPath } from 'url';
const root = path.dirname(fileURLToPath(import.meta.url));
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', eslint: { ignoreDuringBuilds: true }, poweredByHeader: false,
  async redirects() { return [{ source: '/book-a-demo', destination: '/signup', permanent: true }]; },
  webpack: (config) => { config.resolve.alias['@'] = root; return config; },
};
export default nextConfig;
