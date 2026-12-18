import type { ApiItem } from '@/shared/app/components/Api';

export const PageButtonActionsApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'nav\')',
    defaultValue: '\'nav\'',
    description: 'Тег или компонент панели.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'orientation',
    typeSummary: 'enum',
    type: '\'horizontal\' | \'vertical\'',
    defaultValue: '\'horizontal\'',
    description: 'Ось группы.',
  },
  {
    name: 'align',
    typeSummary: 'enum',
    type: '\'start\' | \'center\' | \'end\' | \'justify\'',
    defaultValue: '\'end\'',
    description: 'Выравнивание детей по оси.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Помечает панель недоступной.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description: 'Инлайн-стили корня.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кнопки и другие действия.',
  },
];
