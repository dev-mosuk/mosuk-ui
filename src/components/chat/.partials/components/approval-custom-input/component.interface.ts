import type { Textarea } from '@/components/textarea';

export type ChatApprovalCustomInputProps = Omit<
  Textarea.Props,
  'value' | 'defaultValue' | 'onChange'
>;
