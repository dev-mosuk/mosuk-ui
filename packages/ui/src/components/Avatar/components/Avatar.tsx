'use client';

import {
  AVATAR_DEFAULT_ANIMATION,
  AVATAR_DEFAULT_PRESS,
  AVATAR_DEFAULT_VARIANT
} from '@/components/Avatar/constants/Avatar.constant';
import {
  AvatarPress,
  type AvatarAnimation,
  type AvatarVariant,
} from '@/components/Avatar/enums/Avatar.enums';
import { AvatarProvider } from '@/components/Avatar/providers/Avatar.provider';
import styles from '@/components/Avatar/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { PropsOf } from '@/types/props-of';
import type {
  CSSProperties,
  ElementType,
  PointerEventHandler,
  ReactNode,
  Ref,
} from 'react';

type AvatarOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: AvatarVariant | `${AvatarVariant}`;
  animation?: AvatarAnimation | `${AvatarAnimation}`;
  press?: AvatarPress | `${AvatarPress}` | false;
  isDisabled?: boolean;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
};

export type AvatarProps<C = 'div'> = AvatarOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'onPointerDown'
    | 'children'
    | 'color'
  >;

export function Avatar<C = 'div'>({
  as,
  ref,
  size,
  variant = AVATAR_DEFAULT_VARIANT,
  animation = AVATAR_DEFAULT_ANIMATION,
  press = AVATAR_DEFAULT_PRESS,
  isDisabled,
  className,
  style,
  onPointerDown,
  ...rest
}: AvatarProps<C>) {
  const Component = (as ?? 'div') as ElementType;
  const pressMode = press === false ? AvatarPress.None : press;
  const needsRippleCoords = pressMode === AvatarPress.Ripple;
  const needsInlineSize = pressMode === AvatarPress.Scale;
  const locked = Boolean(isDisabled);
  const isNativeButton = (as ?? 'div') === 'button';

  return (
    <AvatarProvider>
      <Component
        {...rest}
        ref={ref}
        disabled={isNativeButton ? locked : undefined}
        aria-disabled={!isNativeButton && locked ? true : undefined}
        data-variant={variant}
        data-size={size != null ? size : undefined}
        data-animation={animation}
        data-press={pressMode}
        data-disabled={locked || undefined}
        style={
          {
            ...(size != null ? { '--avatar-size-prop': size } : null),
            ...style
          } as CSSProperties
        }
        onPointerDown={(event: React.PointerEvent<HTMLElement>) => {
          if ((needsRippleCoords || needsInlineSize) && !locked) {
            const rect = event.currentTarget.getBoundingClientRect();

            if (needsInlineSize) {
              event.currentTarget.style.setProperty(
                '--press-inline-size',
                `${rect.width}px`,
              );
            }

            if (needsRippleCoords) {
              event.currentTarget.style.setProperty(
                '--press-x',
                `${event.clientX - rect.left}px`,
              );
              event.currentTarget.style.setProperty(
                '--press-y',
                `${event.clientY - rect.top}px`,
              );
            }
          }

          onPointerDown?.(event as never);
        }}
        className={classNames(
          'mosuk-avatar',
          'group/avatar',
          styles.avatar,
          className,
        )}
      >
        {rest?.children}
      </Component>
    </AvatarProvider>
  );
}

