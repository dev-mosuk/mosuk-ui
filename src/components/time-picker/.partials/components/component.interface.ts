import type { Time } from '@internationalized/date';
import type { AriaAttributes, CSSProperties, Ref } from 'react';

export type TimePickerProps = {
  ref?: Ref<HTMLButtonElement>;
  placeholder?: string;
  value?: Time | null;
  defaultValue?: Time | null;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  defaultOpen?: boolean;
  isOpen?: boolean;
  style?: CSSProperties;
  className?: string;
  onChange?: (value: Time | null) => void;
  onOpenChange?: (isOpen: boolean) => void;
  id?: string;
  'aria-label'?: AriaAttributes['aria-label'];
  'aria-labelledby'?: AriaAttributes['aria-labelledby'];
  'aria-describedby'?: AriaAttributes['aria-describedby'];
};
