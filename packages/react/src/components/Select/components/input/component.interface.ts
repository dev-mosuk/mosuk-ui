import type { Input } from '@/components/Input';

export type SelectInputProps = Omit<
  Input.Props<'input'>,
  'value' | 'defaultValue' | 'readOnly' | 'isReadOnly'
>;
