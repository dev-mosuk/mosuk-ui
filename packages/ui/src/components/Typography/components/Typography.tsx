import {
  TYPOGRAPHY_DEFAULT_ALIGN,
  TYPOGRAPHY_DEFAULT_ANIMATION,
  TYPOGRAPHY_DEFAULT_ELEMENT_BY_TYPE,
  TYPOGRAPHY_DEFAULT_PRESS,
  TYPOGRAPHY_DEFAULT_TYPE,
  TYPOGRAPHY_DEFAULT_VARIANT,
} from '@/components/Typography/constants/Typography.constant';
import {
  type TypographyAlign,
  type TypographyAnimation,
  type TypographyLineHeight,
  TypographyPress,
  TypographyType,
  type TypographyVariant,
  type TypographyWeight,
} from '@/components/Typography/enums/Typography.enums';
import styles from '@/components/Typography/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

export type TypographyProps<C = 'p'> = {
  as?: C;
  ref?: Ref<any>;
  type?: TypographyType | `${TypographyType}`;
  align?: TypographyAlign | `${TypographyAlign}`;
  weight?: TypographyWeight | `${TypographyWeight}`;
  lineHeight?: TypographyLineHeight | `${TypographyLineHeight}`;
  variant?: TypographyVariant | `${TypographyVariant}`;
  animation?: TypographyAnimation | `${TypographyAnimation}`;
  press?: TypographyPress | `${TypographyPress}` | false;
  isMuted?: boolean;
  isTruncate?: boolean;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  | 'as'
  | 'ref'
  | 'type'
  | 'color'
  | 'align'
  | 'style'
  | 'className'
  | 'onPointerDown'
  | 'children'
>;

export function Typography<C = 'p'>({
  as,
  type = TYPOGRAPHY_DEFAULT_TYPE,
  align = TYPOGRAPHY_DEFAULT_ALIGN,
  weight,
  lineHeight,
  variant = TYPOGRAPHY_DEFAULT_VARIANT,
  animation = TYPOGRAPHY_DEFAULT_ANIMATION,
  press = TYPOGRAPHY_DEFAULT_PRESS,
  isMuted,
  isTruncate,
  onPointerDown,
  ...rest
}: TypographyProps<C>) {
  const resolvedType = type as TypographyType;
  const Component = (as ||
    TYPOGRAPHY_DEFAULT_ELEMENT_BY_TYPE[resolvedType]) as ElementType;
  const pressMode = press === false ? TypographyPress.None : press;
  const needsRippleCoords = pressMode === TypographyPress.Ripple;
  const needsInlineSize = pressMode === TypographyPress.Scale;

  return (
    <Component
      {...rest}
      data-type={resolvedType}
      data-variant={variant}
      data-align={align}
      data-weight={weight}
      data-leading={lineHeight}
      data-animation={animation}
      data-press={pressMode}
      data-muted={isMuted || undefined}
      onPointerDown={(event: React.PointerEvent<HTMLElement>) => {
        if (needsRippleCoords || needsInlineSize) {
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
        'mosuk-typography',
        'group/typography',
        styles.typography,
        isTruncate && styles.truncate,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}