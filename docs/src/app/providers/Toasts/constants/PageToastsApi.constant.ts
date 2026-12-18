import type { ApiItem } from '@/shared/app/components/Api';

export const PageToastsApiConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Дерево приложения. Провайдер создаёт менеджер, отдаёт context { manager, toast } и рендерит Viewport со списком Toast.Item / custom.',
  },
];
