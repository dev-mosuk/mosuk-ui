import type { Textarea } from '@/components/Textarea';

export type ChatApprovalCustomInputProps = Omit<
  Textarea.Props,
  'value' | 'defaultValue' | 'onChange'
>;
