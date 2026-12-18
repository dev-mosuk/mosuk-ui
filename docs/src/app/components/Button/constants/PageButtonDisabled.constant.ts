export const PageButtonDisabledConstants = [
  {
    name: 'Disabled',
    prop: 'isDisabled' as const,
    isDisabled: true,
    isLoading: false,
  },
  {
    name: 'Loading',
    prop: 'isLoading' as const,
    isDisabled: false,
    isLoading: true,
  },
];
