import type { BadgeProps } from '@/components/Badge/components/component.interface';
import { BADGE_DEFAULT_AS } from '@/components/Badge/constants/component.constants';
import styles from '@/components/Badge/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function Badge<C = 'span'>({
  as,
  ref,
  style,
  className,
  children,
  ...rest
}: BadgeProps<C>) {
  const Component = (as ?? BADGE_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      style={style}
      className={classNames(
        'mosuk-badge',
        'group/badge',
        styles.badge,
        className,
      )}
    >
      {children}
    </Component>
  );
}
