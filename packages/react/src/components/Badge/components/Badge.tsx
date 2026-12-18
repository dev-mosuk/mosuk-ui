import { BADGE_DEFAULT_AS } from '@/components/Badge/constants/Badge.constant';
import styles from '@/components/Badge/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

export type BadgeProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'style' | 'className' | 'children'>;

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