import { Card } from '@/components/Card';
import type { CardProps } from '@/components/Card/components/Card';
import {
  EMPTY_DEFAULT_ANIMATION,
  EMPTY_DEFAULT_PRESS,
  EMPTY_DEFAULT_VARIANT,
} from '@/components/Empty/constants/Empty.constant';
import styles from '@/components/Empty/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export type EmptyProps<C = 'section'> = CardProps<C>;

export function Empty<C = 'section'>({ ...rest }: EmptyProps<C>) {
  return (
    <Card
      {...rest}
      as={(rest.as ?? 'section') as C}
      variant={rest.variant ?? EMPTY_DEFAULT_VARIANT}
      animation={rest.animation ?? EMPTY_DEFAULT_ANIMATION}
      press={rest.press ?? EMPTY_DEFAULT_PRESS}
      className={classNames(
        'mosuk-empty',
        'group/empty',
        styles.empty,
        rest?.className,
      )}
    >
      {rest?.children}
    </Card>
  );
}

