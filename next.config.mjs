import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Keep development hot reloads from overwriting production bundles.
export default function config(phase) {
  return {
    reactStrictMode: true,
    async rewrites() {
      const origin = process.env.API_ORIGIN || 'http://127.0.0.1:8000';
      return {
        beforeFiles: ['/api/v1/:path*', '/sanctum/csrf-cookie'].map((source) => ({
          source,
          destination: origin + source,
        })),
      };
    },
    ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: '.next-dev' } : {}),
  };
}
