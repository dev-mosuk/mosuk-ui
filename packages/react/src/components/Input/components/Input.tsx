import {
  INPUT_DEFAULT_ANIMATION,
  INPUT_DEFAULT_IS_ACTIVE,
  INPUT_DEFAULT_IS_FOCUSED,
  INPUT_DEFAULT_PRESS,
  INPUT_DEFAULT_VARIANT
} from '@/components/Input/constants/Input.constant';
import { InputPress } from '@/components/Input/enums/Input.enums';
import styles from '@/components/Input/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  ElementType,
  useId,
  useRef,
  useState,
  type FocusEventHandler,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';
import type { InputAnimation, InputVariant } from '@/components/Input/enums/Input.enums';
import type { PropsOf } from '@/types/props-of';

type InputOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: InputVariant | `${InputVariant}`;
  animation?: InputAnimation | `${InputAnimation}`;
  press?: InputPress | `${InputPress}` | false;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isDanger?: boolean;
  isActive?: boolean;
  isFocused?: boolean;
  style?: CSSProperties;
  /** @deprecated Use `isDisabled` */
  disabled?: never;
  /** @deprecated Use `isReadOnly` */
  readOnly?: never;
  /** @deprecated Use `isRequired` */
  required?: never;
  onPointerDown?: PointerEventHandler<any>;
  onFocus?: FocusEventHandler<any>;
  onBlur?: FocusEventHandler<any>;
  id?: string;
  name?: string;
  className?: string;
  children?: ReactNode;
};

export type InputProps<C = 'input'> = InputOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'disabled'
    | 'readOnly'
    | 'required'
    | 'aria-invalid'
    | 'style'
    | 'onPointerDown'
    | 'onFocus'
    | 'onBlur'
    | 'id'
    | 'name'
    | 'className'
    | 'children'
  >;

export function Input<C = 'input'>({
  as,
  size,
  variant = INPUT_DEFAULT_VARIANT,
  animation = INPUT_DEFAULT_ANIMATION,
  press = INPUT_DEFAULT_PRESS,
  isDisabled,
  isReadOnly,
  isRequired,
  isDanger,
  isActive = INPUT_DEFAULT_IS_ACTIVE,
  isFocused = INPUT_DEFAULT_IS_FOCUSED,
  style,
  onPointerDown,
  onFocus,
  onBlur,
  ...rest
}: InputProps<C>) {
  const {
    'data-active': dataActiveAttr,
    'data-focus': dataFocusAttr,
    ...domRest
  } = rest as typeof rest & {
    'data-active'?: string | boolean;
    'data-focus'?: string | boolean;
  };

  const Component = (as || 'input') as ElementType;

  const id = domRest?.id ?? useId();
  const name = domRest?.name ?? id;

  const pressMode = press === false ? InputPress.None : press;
  const needsRippleCoords = pressMode === InputPress.Ripple;
  const needsInlineSize = pressMode === InputPress.Scale;
  const hasDataActive =
    isActive || (dataActiveAttr !== undefined && dataActiveAttr !== false);
  const hasDataFocus =
    isFocused || (dataFocusAttr !== undefined && dataFocusAttr !== false);

  const iosZoomLockRef = useRef(false);
  const [isIosZoomLocked, setIsIosZoomLocked] = useState(false);

  const unlockIosZoom = () => {
    iosZoomLockRef.current = false;
    setIsIosZoomLocked(false);
  };

  return (
    <Component
      {...domRest}
      ref={domRest?.ref}
      id={id}
      name={name}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      aria-invalid={isDanger || undefined}
      data-variant={variant}
      data-press={pressMode}
      data-animation={animation}
      data-danger={isDanger || undefined}
      data-active={hasDataActive ? true : undefined}
      data-focus={hasDataFocus ? true : undefined}
      data-ios-zoom-lock={isIosZoomLocked || undefined}
      style={
        {
          ...(size != null ? { '--input-size-prop': size } : null),
          ...style
        } as CSSProperties
      }
      onPointerDown={(event: React.PointerEvent<HTMLElement>) => {
        if (event.pointerType === 'touch') {
          iosZoomLockRef.current = true;
          setIsIosZoomLocked(true);
        }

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
      onFocus={(event: React.FocusEvent<HTMLElement>) => {
        if (iosZoomLockRef.current) {
          requestAnimationFrame(() => {
            requestAnimationFrame(unlockIosZoom);
          });
        }

        onFocus?.(event as never);
      }}
      onBlur={(event: React.FocusEvent<HTMLElement>) => {
        unlockIosZoom();
        onBlur?.(event as never);
      }}
      className={classNames(
        'mosuk-input',
        'group/input',
        styles.input,
        domRest?.className,
      )}
    >
      {domRest?.children}
    </Component>
  );
}
