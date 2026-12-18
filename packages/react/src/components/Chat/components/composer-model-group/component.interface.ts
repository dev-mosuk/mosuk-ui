import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatComposerModelGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title?: ReactNode;
}
