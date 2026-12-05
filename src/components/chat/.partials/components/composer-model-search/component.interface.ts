import type { InputHTMLAttributes } from 'react';

export type ChatComposerModelSearchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue' | 'onChange'
>;
