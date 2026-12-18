import {
  BUTTON_DEFAULT_ANIMATION,
  BUTTON_DEFAULT_AS,
  BUTTON_DEFAULT_FORMAT,
  BUTTON_DEFAULT_IS_ACTIVE,
  BUTTON_DEFAULT_IS_LOADING,
  BUTTON_DEFAULT_PRESS,
  BUTTON_DEFAULT_TYPE,
  BUTTON_DEFAULT_VARIANT,
} from '@/components/Button/constants/Button.constant';
import {
  ButtonAnimation,
  ButtonFormat,
  ButtonPress,
  ButtonVariant,
} from '@/components/Button/enums/Button.enums';
import styles from '@/components/Button/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

type ButtonOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  format?: ButtonFormat | `${ButtonFormat}`;
  variant?: ButtonVariant | `${ButtonVariant}`;
  animation?: ButtonAnimation | `${ButtonAnimation}`;
  press?: ButtonPress | `${ButtonPress}` | false;
  type?: 'button' | 'submit' | 'reset';
  isDisabled?: boolean;
  isLoading?: boolean;
  isActive?: boolean;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
};

export type ButtonProps<C = 'button'> = ButtonOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'disabled'
    | 'type'
    | 'onPointerDown'
    | 'children'
  >;

export function Button<C = 'button'>({
  as,
  size,
  format = BUTTON_DEFAULT_FORMAT,
  variant = BUTTON_DEFAULT_VARIANT,
  animation = BUTTON_DEFAULT_ANIMATION,
  press = BUTTON_DEFAULT_PRESS,
  type = BUTTON_DEFAULT_TYPE,
  isDisabled,
  isLoading = BUTTON_DEFAULT_IS_LOADING,
  isActive = BUTTON_DEFAULT_IS_ACTIVE,
  className,
  style,
  onPointerDown,
  ...rest
}: ButtonProps<C>) {
  const { 'data-active': dataActiveAttr, ...domRest } = rest as typeof rest & {
    'data-active'?: string | boolean;
  };

  const Component = (as ?? BUTTON_DEFAULT_AS) as ElementType;
  const pressMode = press === false ? ButtonPress.None : press;
  const needsRippleCoords = pressMode === ButtonPress.Ripple;
  const needsInlineSize = pressMode === ButtonPress.Scale;
  const locked = Boolean(isDisabled || isLoading);
  const isNativeButton = (as ?? BUTTON_DEFAULT_AS) === BUTTON_DEFAULT_AS;
  const hasDataActive =
    isActive || (dataActiveAttr !== undefined && dataActiveAttr !== false);

  return (
    <Component
      {...domRest}
      type={isNativeButton ? (type as string | undefined) : undefined}
      disabled={isNativeButton ? locked : undefined}
      aria-disabled={!isNativeButton && locked ? true : undefined}
      data-variant={variant}
      data-size={size != null ? size : undefined}
      data-format={format}
      data-disabled={isDisabled || undefined}
      data-loading={isLoading || undefined}
      data-active={hasDataActive ? true : undefined}
      data-press={pressMode}
      data-animation={animation}
      style={
        {
          ...(size != null ? { '--button-size-prop': size } : null),
          ...style,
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
        'mosuk-button',
        'group/button',
        styles.button,
        className,
      )}
    >
      {rest?.children}
    </Component>
  );
}