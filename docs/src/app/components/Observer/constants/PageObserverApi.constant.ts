import type { ApiItem } from '@/shared/app/components/Api';

export const PageObserverApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'aside')",
    defaultValue: "'aside'",
    description: 'Тег якоря. Стили sentinel и ref сохраняются. Часто as="div".',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description:
      'Реф на DOM-элемент as. Его передают в IntersectionObserver.observe.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description:
      'Классы поверх sentinel. Базово уже absolute, 1x1, opacity 0, pointer-events none.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно пусто: якорь невидим и не принимает клики.',
  },
];
