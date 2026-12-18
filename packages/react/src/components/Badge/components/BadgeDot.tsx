import {
  BADGE_DOT_DEFAULT_AS,
  BADGE_DOT_DEFAULT_PLACEMENT,
  BADGE_DOT_DEFAULT_PRESS,
  BADGE_DOT_DEFAULT_VARIANT,
} from '@/components/Badge/constants/Badge.constant';
import {
  BadgePlacement,
  BadgePress,
  BadgeVariant,
} from '@/components/Badge/enums/Badge.enums';
import styles from '@/components/Badge/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

export type BadgeDotProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: BadgeVariant | `${BadgeVariant}`;
  press?: BadgePress | `${BadgePress}` | false;
  placement?: BadgePlacement | `${BadgePlacement}`;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'onPointerDown' | 'children'
>;

export function BadgeDot<C = 'span'>({
  as,
  ref,
  size,
  variant = BADGE_DOT_DEFAULT_VARIANT,
  press = BADGE_DOT_DEFAULT_PRESS,
  placement = BADGE_DOT_DEFAULT_PLACEMENT,
  style,
  className,
  onPointerDown,
  children,
  ...rest
}: BadgeDotProps<C>) {
  const Component = (as ?? BADGE_DOT_DEFAULT_AS) as ElementType;
  const pressMode = press === false ? BadgePress.None : press;
  const needsInlineSize = pressMode === BadgePress.Scale;

  return (
    <Component
      {...rest}
      ref={ref}
      data-variant={variant}
      data-size={size != null ? size : undefined}
      data-press={pressMode}
      data-placement={placement}
      style={
        {
          ...(size != null ? { '--badge-dot-size-prop': size } : null),
          ...style,
        } as CSSProperties
      }
      onPointerDown={(event: React.PointerEvent<HTMLElement>) => {
        if (needsInlineSize) {
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            '--press-inline-size',
            `${rect.width}px`,
          );
        }

        onPointerDown?.(event as never);
      }}
      className={classNames('mosuk-badge-dot', styles.dot, className)}
    >
      {children}
    </Component>
  );
}