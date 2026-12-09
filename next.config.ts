import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  webpack: config => {
    config.parallelism = 128;
    return config;
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) {
    execFileSync(process.execPath, [join(process.cwd(), 'scripts/generate-sitemap.cjs')], { stdio: 'inherit' });
  }
  return nextConfig;
}
