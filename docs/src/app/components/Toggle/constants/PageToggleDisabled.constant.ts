export const PageToggleDisabledConstants: {
  name: string;
  prop: string;
  disabledValues: string[];
}[] = [
  {
    name: 'Одна кнопка',
    prop: 'Toggle.Button isDisabled',
    disabledValues: ['list'],
  },
  {
    name: 'Все кнопки',
    prop: 'Toggle.Button isDisabled',
    disabledValues: ['grid', 'list', 'table'],
  },
];
