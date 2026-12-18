export const PageCardVariantConstants = [
  {
    name: 'Default',
    variant: 'primary' as const,
    description: 'Standard card appearance',
  },
  {
    name: 'secondary',
    variant: 'secondary' as const,
    description: 'Medium prominence (gray-50)',
  },
  {
    name: 'tertiary',
    variant: 'tertiary' as const,
    description: 'Higher prominence (gray-100)',
  },
  {
    name: 'outline',
    variant: 'outline' as const,
    description: 'Border only, no fill',
  },
  {
    name: 'ghost',
    variant: 'ghost' as const,
    description: 'No bg / border / shadow',
  },
];
