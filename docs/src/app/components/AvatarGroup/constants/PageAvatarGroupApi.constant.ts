import type { ApiItem } from '@/shared/app/components/Api';

export const PageAvatarGroupApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'nav')",
    defaultValue: "'nav'",
    description: 'Тег или компонент корня группы.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    description:
      'Размер для дочерних Avatar и Count, если у них свой size не задан.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    description:
      'Variant для дочерних Avatar и Count, если у них свой variant не задан.',
  },
  {
    name: 'max',
    typeSummary: 'number',
    type: 'number | undefined',
    description:
      'Сколько Avatar показать. Остальные скрываются; если нет явного Count - рисуется авто +N.',
  },
  {
    name: 'isGrid',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Сетка без overlap. При true prop overlap игнорируется.',
  },
  {
    name: 'overlap',
    typeSummary: 'union',
    type: "'clip' | 'ring'",
    defaultValue: "'clip'",
    description:
      'Стиль стека: clip - прозрачный шов, ring - обводка. Не действует при isGrid.',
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
    description: 'Avatar и опционально AvatarGroup.Count.',
  },
];

export const PageAvatarGroupApiCountConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент счётчика, например +3.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Переопределяет size группы.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    description: 'Переопределяет variant группы.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Count.',
  },
];
