import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Keep development hot reloads from overwriting production bundles.
export default function config(phase) {
  return {
    reactStrictMode: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next' : '.next-build',
  };
}
