import type { Input } from '@/components/Input';

export type ChatComposerModelSearchProps = Omit<
  Input.Props,
  'value' | 'defaultValue' | 'onChange'
>;
