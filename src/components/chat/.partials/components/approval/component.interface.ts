import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatApprovalOption {
  id: string;
  label: string;
}

export interface ChatApprovalQuestion {
  id: string;
  title: string;
  options?: ChatApprovalOption[];
}

export interface ChatApprovalAnswer {
  selected: string[];
  custom: string;
  isSkipped: boolean;
}

export interface ChatApprovalProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onSubmit'
> {
  questions: ChatApprovalQuestion[];
  onSubmit?: (result: { answers: Record<string, ChatApprovalAnswer> }) => void;
  onDismiss?: () => void;
  children?: ReactNode;
}
