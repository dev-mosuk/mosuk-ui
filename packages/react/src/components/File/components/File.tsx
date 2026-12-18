'use client';
import {
  FILE_DEFAULT_ANIMATION,
  FILE_DEFAULT_PRESS,
  FILE_DEFAULT_VARIANT
} from '@/components/File/constants/File.constant';
import { FilePress } from '@/components/File/enums/File.enums';
import { FileProvider } from '@/components/File/providers/File.provider';
import styles from '@/components/File/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type PointerEventHandler,
  type ReactNode,
  type Ref,
} from 'react';
import type { FileAnimation, FileVariant } from '@/components/File/enums/File.enums';
import type { PropsOf } from '@/types/props-of';

type FileOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  variant?: FileVariant | `${FileVariant}`;
  animation?: FileAnimation | `${FileAnimation}`;
  press?: FilePress | `${FilePress}` | false;
  isDisabled?: boolean;
  name?: string | null;
  extension?: string | null;
  style?: CSSProperties;
  className?: string;
  onPointerDown?: PointerEventHandler<any>;
  children?: ReactNode;
};

export type FileProps<C = 'div'> = FileOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'onPointerDown'
    | 'children'
    | 'color'
    | 'name'
  >;

export function File<C = 'div'>({
  as,
  ref,
  size,
  variant = FILE_DEFAULT_VARIANT,
  animation = FILE_DEFAULT_ANIMATION,
  press = FILE_DEFAULT_PRESS,
  isDisabled,
  name,
  extension,
  className,
  style,
  onPointerDown,
  ...rest
}: FileProps<C>) {
  const Component = (as ?? 'div') as ElementType;
  const pressMode = press === false ? FilePress.None : press;
  const needsRippleCoords = pressMode === FilePress.Ripple;
  const needsInlineSize = pressMode === FilePress.Scale;
  const locked = Boolean(isDisabled);
  const isNativeButton = (as ?? 'div') === 'button';

  return (
    <FileProvider name={name} extension={extension}>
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
            ...(size != null ? { '--file-size-prop': size } : null),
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
          'mosuk-file',
          'group/file',
          styles.file,
          className,
        )}
      >
        {rest?.children}
      </Component>
    </FileProvider>
  );
}
