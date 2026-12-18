import dotenv from 'dotenv';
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

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Monorepo root (packages/react/dist). Без этого Turbopack не читает пакет вне cwd.
  turbopack: {
    root: path.resolve(process.cwd(), '..'),
    resolveAlias: {
      // Demos under packages/react/src must resolve the published package.
      'mosuk-ui': path.resolve(process.cwd(), 'node_modules/mosuk-ui'),
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'mosuk-ui': path.resolve(process.cwd(), 'node_modules/mosuk-ui'),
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

  transpilePackages: ['mosuk-ui'],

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
      {
        source: '/blocks/hero-sheet',
        destination: '/blocks/HeroSheet',
        permanent,
      },
      {
        source: '/blocks/tbank-terminal',
        destination: '/blocks/TBankTerminal',
        permanent,
      },
      {
        source: '/blocks/TbankTerminal',
        destination: '/blocks/TBankTerminal',
        permanent,
      },
      {
        source: '/components/progress-circle',
        destination: '/components/ProgressCircle',
        permanent,
      },
      {
        source: '/components/tabs',
        destination: '/components/Tabs',
        permanent,
      },
      {
        source: '/components/hint',
        destination: '/components/Hint',
        permanent,
      },
      {
        source: '/components/drawer',
        destination: '/components/Drawer',
        permanent,
      },
      {
        source: '/components/video',
        destination: '/components/Video',
        permanent,
      },
      {
        source: '/components/tooltip',
        destination: '/components/Tooltip',
        permanent,
      },
      {
        source: '/components/composed-chart',
        destination: '/components/ComposedChart',
        permanent,
      },
      {
        source: '/components/input-otp',
        destination: '/components/InputOtp',
        permanent,
      },
      {
        source: '/components/scroll-shadow',
        destination: '/components/ScrollShadow',
        permanent,
      },
      {
        source: '/components/swiper',
        destination: '/components/Swiper',
        permanent,
      },
      {
        source: '/components/section',
        destination: '/components/Section',
        permanent,
      },
      {
        source: '/components/specifications',
        destination: '/components/Specifications',
        permanent,
      },
      {
        source: '/components/calendar',
        destination: '/components/Calendar',
        permanent,
      },
      {
        source: '/components/card',
        destination: '/components/Card',
        permanent,
      },
      {
        source: '/components/chart-tooltip',
        destination: '/components/ChartTooltip',
        permanent,
      },
      {
        source: '/components/navigation-menu',
        destination: '/components/NavigationMenu',
        permanent,
      },
      {
        source: '/components/empty',
        destination: '/components/Empty',
        permanent,
      },
      {
        source: '/components/chat',
        destination: '/components/Chat',
        permanent,
      },
      {
        source: '/components/color-swatch-picker',
        destination: '/components/ColorSwatchPicker',
        permanent,
      },
      {
        source: '/components/time-picker',
        destination: '/components/TimePicker',
        permanent,
      },
      {
        source: '/components/file',
        destination: '/components/File',
        permanent,
      },
      {
        source: '/components/slider-cell',
        destination: '/components/SliderCell',
        permanent,
      },
      {
        source: '/components/accordion',
        destination: '/components/Accordion',
        permanent,
      },
      {
        source: '/components/markdown',
        destination: '/components/Markdown',
        permanent,
      },
      {
        source: '/components/skeleton',
        destination: '/components/Skeleton',
        permanent,
      },
      {
        source: '/components/separator',
        destination: '/components/Separator',
        permanent,
      },
      {
        source: '/components/progress-bar',
        destination: '/components/ProgressBar',
        permanent,
      },
      {
        source: '/components/toast',
        destination: '/components/Toast',
        permanent,
      },
      {
        source: '/components/chip',
        destination: '/components/Chip',
        permanent,
      },
      {
        source: '/components/segment',
        destination: '/components/Segment',
        permanent,
      },
      {
        source: '/components/pie-chart',
        destination: '/components/PieChart',
        permanent,
      },
      {
        source: '/components/multi-select',
        destination: '/components/MultiSelect',
        permanent,
      },
      {
        source: '/components/checkbox',
        destination: '/components/Checkbox',
        permanent,
      },
      {
        source: '/components/code',
        destination: '/components/Code',
        permanent,
      },
      {
        source: '/components/observer',
        destination: '/components/Observer',
        permanent,
      },
      {
        source: '/components/slider',
        destination: '/components/Slider',
        permanent,
      },
      {
        source: '/components/bar-chart',
        destination: '/components/BarChart',
        permanent,
      },
      {
        source: '/components/stepper',
        destination: '/components/Stepper',
        permanent,
      },
      {
        source: '/components/text-editor',
        destination: '/components/TextEditor',
        permanent,
      },
      {
        source: '/components/image',
        destination: '/components/Image',
        permanent,
      },
      {
        source: '/components/color-slider',
        destination: '/components/ColorSlider',
        permanent,
      },
      {
        source: '/components/context-menu',
        destination: '/components/ContextMenu',
        permanent,
      },
      {
        source: '/components/toggle',
        destination: '/components/Toggle',
        permanent,
      },
      {
        source: '/components/chart-legend',
        destination: '/components/ChartLegend',
        permanent,
      },
      {
        source: '/components/popover',
        destination: '/components/Popover',
        permanent,
      },
      {
        source: '/components/input-group',
        destination: '/components/InputGroup',
        permanent,
      },
      {
        source: '/components/action',
        destination: '/components/Action',
        permanent,
      },
      {
        source: '/components/radar-chart',
        destination: '/components/RadarChart',
        permanent,
      },
      {
        source: '/components/textarea',
        destination: '/components/Textarea',
        permanent,
      },
      {
        source: '/components/link',
        destination: '/components/Link',
        permanent,
      },
      {
        source: '/components/table',
        destination: '/components/Table',
        permanent,
      },
      {
        source: '/components/radial-chart',
        destination: '/components/RadialChart',
        permanent,
      },
      {
        source: '/components/kanban',
        destination: '/components/Kanban',
        permanent,
      },
      {
        source: '/components/avatar',
        destination: '/components/Avatar',
        permanent,
      },
      {
        source: '/components/fieldset',
        destination: '/components/Fieldset',
        permanent,
      },
      {
        source: '/components/typography',
        destination: '/components/Typography',
        permanent,
      },
      {
        source: '/components/area-chart',
        destination: '/components/AreaChart',
        permanent,
      },
      {
        source: '/components/color-area',
        destination: '/components/ColorArea',
        permanent,
      },
      {
        source: '/components/switch',
        destination: '/components/Switch',
        permanent,
      },
      {
        source: '/components/line-chart',
        destination: '/components/LineChart',
        permanent,
      },
      {
        source: '/components/avatar-group',
        destination: '/components/AvatarGroup',
        permanent,
      },
      {
        source: '/components/list-box',
        destination: '/components/ListBox',
        permanent,
      },
      {
        source: '/components/color-field',
        destination: '/components/ColorField',
        permanent,
      },
      {
        source: '/components/color-swatch',
        destination: '/components/ColorSwatch',
        permanent,
      },
      {
        source: '/components/counter',
        destination: '/components/Counter',
        permanent,
      },
      {
        source: '/components/article',
        destination: '/components/Article',
        permanent,
      },
      {
        source: '/components/button-actions',
        destination: '/components/ButtonActions',
        permanent,
      },
      {
        source: '/components/color-picker',
        destination: '/components/ColorPicker',
        permanent,
      },
      {
        source: '/components/breadcrumbs',
        destination: '/components/Breadcrumbs',
        permanent,
      },
      {
        source: '/components/keyboard',
        destination: '/components/Keyboard',
        permanent,
      },
      {
        source: '/components/upload',
        destination: '/components/Upload',
        permanent,
      },
      {
        source: '/components/virtualizer',
        destination: '/components/Virtualizer',
        permanent,
      },
      {
        source: '/components/button-group',
        destination: '/components/ButtonGroup',
        permanent,
      },
      {
        source: '/components/sortable',
        destination: '/components/Sortable',
        permanent,
      },
      {
        source: '/components/badge',
        destination: '/components/Badge',
        permanent,
      },
      {
        source: '/blocks/yandex-map',
        destination: '/blocks/YandexMap',
        permanent,
      },
      {
        source: '/hooks/storage-cookie',
        destination: '/hooks/StorageCookie',
        permanent,
      },
      {
        source: '/hooks/toasts',
        destination: '/hooks/Toasts',
        permanent,
      },
      {
        source: '/hooks/screen-size',
        destination: '/hooks/ScreenSize',
        permanent,
      },
      {
        source: '/hooks/theme',
        destination: '/hooks/Theme',
        permanent,
      },
      {
        source: '/hooks/container-size',
        destination: '/hooks/ContainerSize',
        permanent,
      },
      {
        source: '/hooks/storage-local',
        destination: '/hooks/StorageLocal',
        permanent,
      },
      {
        source: '/providers/toasts',
        destination: '/providers/Toasts',
        permanent,
      },
      {
        source: '/providers/theme',
        destination: '/providers/Theme',
        permanent,
      },
      {
        source: '/providers/yandex-metrika',
        destination: '/providers/YandexMetrika',
        permanent,
      },
      {
        source: '/providers/tbank',
        destination: '/providers/Tbank',
        permanent,
      },
      {
        source: '/providers/yandex-map',
        destination: '/providers/YandexMap',
        permanent,
      },
      {
        source: '/services/storage-cookie',
        destination: '/services/StorageCookie',
        permanent,
      },
      {
        source: '/services/toasts',
        destination: '/services/Toasts',
        permanent,
      },
      {
        source: '/services/storage-local',
        destination: '/services/StorageLocal',
        permanent,
      },
      {
        source: '/layout/resizable',
        destination: '/layout/Resizable',
        permanent,
      },
    ];
  },


  experimental: {
    viewTransition: true,
  },
};

module.exports = nextConfig;
