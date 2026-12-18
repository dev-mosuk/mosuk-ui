import type { HTMLAttributes } from 'react';

export type SegmentSeparatorProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;
