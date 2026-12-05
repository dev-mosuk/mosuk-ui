import type { TextareaHTMLAttributes } from 'react';

export type ChatApprovalCustomInputProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'defaultValue' | 'onChange'
>;
