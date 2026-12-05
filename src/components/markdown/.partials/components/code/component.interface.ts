import type { ComponentPropsWithoutRef } from 'react';

export type MarkdownCodeProps = ComponentPropsWithoutRef<'code'> & {
  node?: unknown;
  'data-block'?: string;
};
