import type { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatToolProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  name: string;
  state?: ChatToolState | `${ChatToolState}`;
  input?: unknown;
  output?: unknown;
  argsText?: string;
  errorText?: string;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onApprove?: () => void;
  onReject?: () => void;
  children?: ReactNode;
}
