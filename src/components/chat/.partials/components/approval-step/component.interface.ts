import type { ButtonHTMLAttributes } from 'react';

export interface ChatApprovalStepProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'id'
> {
  id: string;
}
