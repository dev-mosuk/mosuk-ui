import type { TableLayoutProps } from 'react-stately/useVirtualizerState';

/** Стартовые высоты под padding table `.column` / `.cell` при `--spacing: 4px`. */
export const VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS = {
  headingHeight: 40,
  rowHeight: 44,
} satisfies TableLayoutProps;