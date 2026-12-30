import type { NextConfig } from 'next';

// Set BASE_PATH when the site is served from a subfolder, e.g. BASE_PATH=/demo
const basePath = process.env.BASE_PATH ?? '';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Lets src/app/global-not-found.tsx be the 404 page for every language
  experimental: { globalNotFound: true },
};

export default config;
