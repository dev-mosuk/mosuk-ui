import {
  ACTION_DEFAULT_ANIMATION,
  ACTION_DEFAULT_IS_DISABLED,
  ACTION_DEFAULT_PRESS,
} from '@/components/Action/constants/Action.constant';
import {
  ActionAnimation,
  ActionPress,
} from '@/components/Action/enums/Action.enums';
import styles from '@/components/Action/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

type ActionOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  animation?: ActionAnimation | `${ActionAnimation}`;
  press?: ActionPress | `${ActionPress}` | false;
  isDisabled?: boolean;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
};

export type ActionProps<C = 'div'> = ActionOwnProps<C> &
  Omit<
    PropsOf<C>,
    'as' | 'ref' | 'className' | 'style' | 'onPointerDown' | 'children'
  >;

export function Action<C = 'div'>({
  as,
  ref,
  animation = ACTION_DEFAULT_ANIMATION,
  press = ACTION_DEFAULT_PRESS,
  isDisabled = ACTION_DEFAULT_IS_DISABLED,
  className,
  style,
  onPointerDown,
  ...rest
}: ActionProps<C>) {
  const Component = (as ?? 'div') as ElementType;
  const pressMode = press === false ? ActionPress.None : press;
  const needsRippleCoords = pressMode === ActionPress.Ripple;
  const needsInlineSize = pressMode === ActionPress.Scale;
  const locked = Boolean(isDisabled);
  const isNativeButton = (as ?? 'div') === 'button';

  return (
    <Component
      {...rest}
      ref={ref}
      disabled={isNativeButton ? locked : undefined}
      aria-disabled={!isNativeButton && locked ? true : undefined}
      data-animation={animation}
      data-press={pressMode}
      data-disabled={locked || undefined}
      style={style}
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
        'mosuk-action',
        'group/action',
        styles.action,
        className,
      )}
    >
      {rest?.children}
    </Component>
  );
}