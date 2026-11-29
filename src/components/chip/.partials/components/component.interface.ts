import type {
  ChipAnimation,
  ChipColor,
  ChipFormat,
  ChipVariant,
} from '@/components/chip/.partials/enums/component.enums';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

type ChipOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  format?: ChipFormat | `${ChipFormat}`;
  variant?: ChipVariant | `${ChipVariant}`;
  color?: ChipColor | `${ChipColor}`;
  animation?: ChipAnimation | `${ChipAnimation}`;
  type?: 'button' | 'submit' | 'reset';
  isDisabled?: boolean;
  isLoading?: boolean;
  isActive?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type ChipProps<C = 'span'> = ChipOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'disabled'
    | 'type'
    | 'color'
    | 'children'
  >;
