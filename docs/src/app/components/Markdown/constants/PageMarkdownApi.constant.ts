import type { ApiItem } from '@/shared/app/components/Api';

export const PageMarkdownApiRootConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'string',
    type: 'string',
    description: 'Исходный markdown-текст. Обязательный prop.',
  },
  {
    name: 'isStreaming',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Режим Streamdown streaming: незавершённый markdown и caret. Иначе static.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корневого контейнера.',
  },
];
