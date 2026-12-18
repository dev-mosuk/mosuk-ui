import {
  HINT_DEFAULT_ANIMATION,
  HINT_DEFAULT_PRESS,
  HINT_DEFAULT_TYPE,
  HINT_DEFAULT_VARIANT,
} from '@/components/Hint/constants/Hint.constant';
import type {
  HintAnimation,
  HintPress,
  HintVariant,
} from '@/components/Hint/enums/Hint.enums';
import styles from '@/components/Hint/styles/styles.module.css';
import { Typography } from '@/components/Typography';
import type { TypographyType } from '@/components/Typography/enums/Typography.enums';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { type PointerEventHandler, type Ref } from 'react';

export type HintProps<C = 'p'> = {
  as?: C;
  ref?: Ref<any>;
  type?: TypographyType | `${TypographyType}`;
  variant?: HintVariant | `${HintVariant}`;
  animation?: HintAnimation | `${HintAnimation}`;
  press?: HintPress | `${HintPress}` | false;
  onPointerDown?: PointerEventHandler<any>;
  className?: string;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'type' | 'color' | 'onPointerDown' | 'className'
>;

export function Hint<C = 'p'>({
  as,
  ref,
  type = HINT_DEFAULT_TYPE,
  variant = HINT_DEFAULT_VARIANT,
  animation = HINT_DEFAULT_ANIMATION,
  press = HINT_DEFAULT_PRESS,
  onPointerDown,
  className,
  ...rest
}: HintProps<C>) {
  return (
    <Typography
      {...({
        ...rest,
        as,
        ref,
        type,
        variant,
        animation,
        press,
        onPointerDown,
        className: classNames(
          'mosuk-hint',
          'group/hint',
          styles.hint,
          className,
        ),
      } as Typography.Props<C>)}
    />
  );
}