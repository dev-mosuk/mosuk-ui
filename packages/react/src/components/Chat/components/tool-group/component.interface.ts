import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatToolGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
