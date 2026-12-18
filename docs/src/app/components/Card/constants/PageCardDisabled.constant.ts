export const PageCardDisabledConstants = [
  {
    name: 'Обычная',
    prop: 'default' as const,
    isDisabled: false,
  },
  {
    name: 'Disabled',
    prop: 'isDisabled' as const,
    isDisabled: true,
  },
];
