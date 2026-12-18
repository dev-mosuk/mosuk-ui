import type { ApiItem } from '@/shared/app/components/Api';

export const PageFieldsetApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'fieldset')",
    defaultValue: "'fieldset'",
    description: 'Тег группы полей.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'Ставит disabled на fieldset и блокирует поля внутри.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корня.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Field с Label и Input, затем Hint.',
  },
];

export const PageFieldsetApiFieldConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег строки поля.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент Field.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы Field.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Label и Input.',
  },
];

export const PageFieldsetApiLabelConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'label')",
    defaultValue: "'label'",
    description: 'Тег подписи.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент Label.',
  },
  {
    name: 'htmlFor',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'id инпута. Если не задан, kit связывает label с Input сам.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст подписи.',
  },
];

export const PageFieldsetApiInputConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'input')",
    defaultValue: "'input'",
    description: 'Контрол поля. as подменяет нативный input.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент контрола.',
  },
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'id инпута. Если не передан, kit выставляет сам.',
  },
  {
    name: 'name',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'name поля.',
  },
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Подсказка пустого поля.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы инпута.',
  },
];

export const PageFieldsetApiHintConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'p')",
    defaultValue: "'p'",
    description: 'Тег подсказки.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент Hint.',
  },
  {
    name: 'type',
    typeSummary: 'enum',
    type: "'info' | 'success' | 'warning' | 'error'",
    description: 'Fieldset.ENUMS.Type. Красит рамку Field.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст подсказки.',
  },
];
