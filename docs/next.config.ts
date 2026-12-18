import dotenv from 'dotenv';
import type { NextConfig } from 'next';
import path from 'path';

function repoEnvPaths(filename: string): string[] {
  return [path.join(process.cwd(), filename)];
}

/** База `.env.production`. В development `.env.development` перекрывает совпадающие ключи (`override`). */
function loadAppEnv(): void {
  for (const file of repoEnvPaths('.env.production')) {
    dotenv.config({ path: file });
  }

  if (process.env.NODE_ENV === 'production') {
    return;
  }

  for (const file of repoEnvPaths('.env.development')) {
    dotenv.config({ path: file, override: true });
  }
}

loadAppEnv();

const mosukUiDist = path.resolve(process.cwd(), '../packages/ui/dist');

const nextConfig: NextConfig = {
  // Monorepo root (packages/ui/dist). Без этого Turbopack не читает пакет вне cwd.
  turbopack: {
    root: path.resolve(process.cwd(), '..'),
    resolveAlias: {
      // Workspace links @mosuk/ui → packages/ui (source). Docs need dist exports.
      '@mosuk/ui': mosukUiDist,
      '@mosuk/ui/*': path.join(mosukUiDist, '*'),
    },
  },
  webpack: (config: {
    resolve?: { alias?: Record<string, string | false | string[]> };
  }) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mosuk/ui': mosukUiDist,
    };
    return config;
  },

  env: {
    // APP
    NEXT_PUBLIC_APP_NAME: process.env.APP_NAME,
    NEXT_PUBLIC_APP_DOMAIN: process.env.APP_DOMAIN,
    NEXT_PUBLIC_APP_URL: process.env.APP_URL,

    // SERVICE
    NEXT_PUBLIC_SERVICE_NAME: process.env.SERVICE_NAME,
    NEXT_PUBLIC_SERVICE_DOMAIN: process.env.SERVICE_DOMAIN,
    NEXT_PUBLIC_SERVICE_URL: process.env.SERVICE_URL,
    NEXT_PUBLIC_SERVICE_PORT: process.env.SERVICE_PORT,
  },

  allowedDevOrigins: [process.env.SERVICE_URL].filter(Boolean) as string[],

  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 80, 100],
    deviceSizes: [320, 480, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 96, 128, 192, 256, 320, 384, 512],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.storage.mosuk.ru',
      },
    ],
  },

  transpilePackages: ['@mosuk/ui'],

  async redirects() {
    const permanent = true;

    return [
      {
        source: '/mcp',
        destination: '/api/mcp',
        permanent,
      },
      {
        source: '/api/kit',
        destination: '/api/mcp',
        permanent,
      },
      {
        source: '/llms.txt',
        destination: '/overview/llms.txt',
        permanent,
      },
      {
        source: '/llms-components.txt',
        destination: '/overview/llms-components.txt',
        permanent,
      },
      {
        source: '/agents/llms-txt',
        destination: '/overview/llms-txt',
        permanent,
      },
      {
        source: '/agents/mcp-server',
        destination: '/overview/mcp-server',
        permanent,
      },
      {
        source: '/agents/agent-skills',
        destination: '/overview/agent-skills',
        permanent,
      },
      {
        source: '/agents/agents-md',
        destination: '/overview/agents-md',
        permanent,
      },
      {
        source: '/agents/design-md',
        destination: '/overview/design-md',
        permanent,
      },
      {
        source: '/agents/theming',
        destination: '/overview/theming-for-agents',
        permanent,
      },
      {
        source: '/overview/handbook/shared',
        destination: '/overview/handbook',
        permanent,
      },
      {
        source: '/overview/handbook/components',
        destination: '/overview/handbook/composition',
        permanent,
      },
      {
        source: '/overview/handbook/pages',
        destination: '/overview/handbook',
        permanent,
      },
      {
        source: '/overview/handbook/naming',
        destination: '/overview/handbook',
        permanent,
      },
      {
        source: '/overview/handbook/styling-component',
        destination: '/overview/handbook/styling',
        permanent,
      },
      // kebab/case → PascalCase: docs/src/proxy.ts (exact match; next.config is case-insensitive)
    ];
  },


};

module.exports = nextConfig;
