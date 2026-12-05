import type { KeyboardSymbolName } from '@/components/keyboard/.partials/constants/component.constants';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, Ref } from 'react';

export type KeyboardSymbolProps<C = 'abbr'> = {
  as?: C;
  ref?: Ref<any>;
  keyValue: KeyboardSymbolName;
  style?: CSSProperties;
  className?: string;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'children' | 'title'
>;
