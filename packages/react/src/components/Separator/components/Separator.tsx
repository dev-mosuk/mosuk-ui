import {
  SEPARATOR_DEFAULT_ORIENTATION,
  SEPARATOR_DEFAULT_VARIANT,
} from '@/components/Separator/constants/Separator.constant';
import type {
  SeparatorOrientation,
  SeparatorVariant,
} from '@/components/Separator/enums/Separator.enums';
import styles from '@/components/Separator/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { type ElementType, type Ref } from 'react';

export type SeparatorProps<C = 'hr'> = {
  as?: C;
  ref?: Ref<any>;
  orientation?: SeparatorOrientation | `${SeparatorOrientation}`;
  variant?: SeparatorVariant | `${SeparatorVariant}`;
  className?: string;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'color' | 'className'>;

export function Separator<C = 'hr'>({
  as,
  orientation = SEPARATOR_DEFAULT_ORIENTATION,
  variant = SEPARATOR_DEFAULT_VARIANT,
  ...rest
}: SeparatorProps<C>) {
  const Component = (as || 'hr') as ElementType;

  return (
    <Component
      {...rest}
      data-orientation={orientation}
      data-variant={variant}
      aria-orientation={orientation}
      className={classNames(
        'mosuk-separator',
        styles.separator,
        rest?.className,
      )}
    />
  );
}