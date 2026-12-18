import {
  CARD_DEFAULT_ANIMATION,
  CARD_DEFAULT_PRESS,
  CARD_DEFAULT_VARIANT,
} from '@/components/Card/constants/Card.constant';
import {
  CardPress,
  type CardAnimation,
  type CardVariant,
} from '@/components/Card/enums/Card.enums';
import styles from '@/components/Card/styles/style.module.css';
import classNames from 'classnames';
import React from 'react';
import type {
  CSSProperties,
  ElementType,
  PointerEventHandler,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';

type CardOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  variant?: CardVariant | `${CardVariant}`;
  animation?: CardAnimation | `${CardAnimation}`;
  press?: CardPress | `${CardPress}` | false;
  isDisabled?: boolean;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
};

export type CardProps<C = 'div'> = CardOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'width'
    | 'className'
    | 'style'
    | 'onPointerDown'
    | 'children'
  >;

export function Card<C = 'div'>({
  as,
  variant = CARD_DEFAULT_VARIANT,
  animation = CARD_DEFAULT_ANIMATION,
  press = CARD_DEFAULT_PRESS,
  isDisabled,
  className,
  style,
  onPointerDown,
  ...rest
}: CardProps<C>) {
  const Component = (as ?? 'div') as ElementType;
  const pressMode = press === false ? CardPress.None : press;
  const needsRippleCoords = pressMode === CardPress.Ripple;
  const needsInlineSize = pressMode === CardPress.Scale;
  const locked = Boolean(isDisabled);
  const isNativeButton = (as ?? 'div') === 'button';

  return (
    <Component
      {...rest}
      disabled={isNativeButton ? locked : undefined}
      aria-disabled={!isNativeButton && locked ? true : undefined}
      data-variant={variant}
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
      className={classNames('mosuk-card', 'group/card', styles.card, className)}
    >
      {rest?.children}
    </Component>
  );
}

