import type { HTMLAttributes } from 'react';

export type TabsHeaderSeparatorProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;
