import type { KeyboardVariant } from '@/components/keyboard/.partials/enums/component.enums';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

export type KeyboardProps<C = 'kbd'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: KeyboardVariant | `${KeyboardVariant}`;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'children'
>;
