import type { ApiItem } from '@/shared/app/components/Api';

export const PageUploadApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType',
    defaultValue: "'fieldset'",
    description: 'Тег корня Upload.',
  },
  {
    name: 'accept',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Нативный accept (типы файлов).',
  },
  {
    name: 'multiple',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Разрешает выбрать несколько файлов.',
  },
  {
    name: 'capture',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Нативный capture (камера / микрофон).',
  },
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Id скрытого input. Без prop - useId().',
  },
  {
    name: 'name',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Name скрытого input. Без prop - равен id.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает выбор файлов.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Только чтение: input readOnly.',
  },
  {
    name: 'isRequired',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Обязательное поле: input required.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(files: File[]) => void',
    description: 'Список выбранных файлов. Заменяет нативный onChange у input.',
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
    description: 'Обычно Upload.Open.',
  },
];

export const PageUploadApiOpenConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType',
    defaultValue: "'label'",
    description: 'Тег триггера. Клик открывает выбор файла.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Open.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент триггера (иконка, текст).',
  },
];
