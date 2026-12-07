import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'] },
    },
  },
};

// The development router can return a normal 404 for an unknown language segment.
export default function config(phase) {
  if (phase === PHASE_DEVELOPMENT_SERVER) return { ...nextConfig, output: undefined };
  return nextConfig;
}
