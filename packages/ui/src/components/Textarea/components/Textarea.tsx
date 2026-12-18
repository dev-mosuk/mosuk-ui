import {
  TEXTAREA_DEFAULT_ANIMATION,
  TEXTAREA_DEFAULT_IS_AUTO_SIZE,
  TEXTAREA_DEFAULT_PRESS,
  TEXTAREA_DEFAULT_VARIANT
} from '@/components/Textarea/constants/Textarea.constant';
import { TextareaPress } from '@/components/Textarea/enums/Textarea.enums';
import styles from '@/components/Textarea/styles/styles.module.css';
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
import TextareaAutosizePrimitive from 'react-textarea-autosize';
import type { TextareaAutosizeProps } from 'react-textarea-autosize';
import type { TextareaAnimation, TextareaVariant } from '@/components/Textarea/enums/Textarea.enums';
import type { PropsOf } from '@/types/props-of';

type TextareaOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: TextareaVariant | `${TextareaVariant}`;
  animation?: TextareaAnimation | `${TextareaAnimation}`;
  press?: TextareaPress | `${TextareaPress}` | false;
  minRows?: TextareaAutosizeProps['minRows'];
  maxRows?: TextareaAutosizeProps['maxRows'];
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isDanger?: boolean;
  isAutoSize?: boolean;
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

export type TextareaProps<C = 'textarea'> = TextareaOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'disabled'
    | 'readOnly'
    | 'required'
    | 'aria-invalid'
    | 'style'
    | 'minRows'
    | 'maxRows'
    | 'onPointerDown'
    | 'onFocus'
    | 'onBlur'
    | 'id'
    | 'name'
    | 'className'
    | 'children'
  >;

export function Textarea<C = 'textarea'>({
  as,
  size,
  variant = TEXTAREA_DEFAULT_VARIANT,
  animation = TEXTAREA_DEFAULT_ANIMATION,
  press = TEXTAREA_DEFAULT_PRESS,
  minRows,
  maxRows,
  isDisabled,
  isReadOnly,
  isRequired,
  isDanger,
  isAutoSize = TEXTAREA_DEFAULT_IS_AUTO_SIZE,
  style,
  onPointerDown,
  onFocus,
  onBlur,
  ...rest
}: TextareaProps<C>) {
  const Component = (
    isAutoSize ? TextareaAutosizePrimitive : as || 'textarea'
  ) as ElementType;

  const id = rest?.id ?? useId();
  const name = rest?.name ?? id;

  const pressMode = press === false ? TextareaPress.None : press;
  const needsRippleCoords = pressMode === TextareaPress.Ripple;
  const needsInlineSize = pressMode === TextareaPress.Scale;

  const iosZoomLockRef = useRef(false);
  const [isIosZoomLocked, setIsIosZoomLocked] = useState(false);

  const unlockIosZoom = () => {
    iosZoomLockRef.current = false;
    setIsIosZoomLocked(false);
  };

  return (
    <Component
      {...rest}
      {...(isAutoSize ? { minRows, maxRows } : {})}
      ref={rest?.ref}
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
      data-autosize={isAutoSize || undefined}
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
        'mosuk-textarea',
        'group/textarea',
        styles.textarea,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
