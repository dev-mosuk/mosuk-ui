import type { ApiItem } from '@/shared/app/components/Api';

export const PageVideoApiRootConstants: ApiItem[] = [
  {
    name: 'src',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Адрес ролика.',
  },
  {
    name: 'poster',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Кадр до воспроизведения.',
  },
  {
    name: 'controls',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Нативные элементы управления.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы нативного video.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'source, track или fallback-текст.',
  },
  {
    name: '...VideoHTMLAttributes',
    typeSummary: 'attrs',
    type: 'VideoHTMLAttributes<HTMLVideoElement>',
    description: 'Стандартные атрибуты video.',
  },
];
