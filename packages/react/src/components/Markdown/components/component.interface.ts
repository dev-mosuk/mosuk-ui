import type { HTMLAttributes } from 'react';

export interface MarkdownProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children: string;
  isStreaming?: boolean;
}
