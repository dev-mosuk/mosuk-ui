import type { ChatSourceItem } from '@/components/chat/.partials/components/source/component.interface';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatSourcesProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  sources: ChatSourceItem[];
  maxVisible?: number;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
