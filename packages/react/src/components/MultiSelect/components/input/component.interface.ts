import type { Input } from '@/components/Input';

export type MultiSelectInputProps = Omit<
  Input.Props<'input'>,
  'value' | 'defaultValue' | 'readOnly' | 'isReadOnly'
>;
