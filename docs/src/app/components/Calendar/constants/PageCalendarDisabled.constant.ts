export const PageCalendarDisabledConstants = [
  {
    name: 'Активно',
    prop: 'default' as const,
    isDisabled: false,
    isReadOnly: false,
  },
  {
    name: 'Отключено',
    prop: 'isDisabled' as const,
    isDisabled: true,
    isReadOnly: false,
  },
  {
    name: 'Только чтение',
    prop: 'isReadOnly' as const,
    isDisabled: false,
    isReadOnly: true,
  },
];
