export const PageImageFallbackConstants = [
  { name: 'Текст', mode: 'fallback' as const, label: 'IMG' },
  { name: 'Broken src', mode: 'broken' as const, label: '??' },
  { name: 'delayMs', mode: 'delay' as const, label: 'icon' },
] as const;
