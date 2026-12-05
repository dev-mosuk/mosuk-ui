import type { ChatApprovalOption } from '@/components/chat/.partials/components/approval/component.interface';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatApprovalOptionsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children?: ReactNode | ((option: ChatApprovalOption) => ReactNode);
}
