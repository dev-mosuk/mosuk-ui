import type { Input } from '@/components/input';

export type ChatComposerModelSearchProps = Omit<
  Input.Props,
  'value' | 'defaultValue' | 'onChange'
>;
