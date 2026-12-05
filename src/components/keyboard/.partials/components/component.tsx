import type { KeyboardProps } from '@/components/keyboard/.partials/components/component.interface';
import {
  KEYBOARD_DEFAULT_AS,
  KEYBOARD_DEFAULT_VARIANT,
} from '@/components/keyboard/.partials/constants/component.constants';
import styles from '@/components/keyboard/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function Keyboard<C = 'kbd'>({
  as,
  ref,
  variant = KEYBOARD_DEFAULT_VARIANT,
  style,
  className,
  children,
  ...rest
}: KeyboardProps<C>) {
  const Component = (as ?? KEYBOARD_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      data-variant={variant}
      style={style}
      className={classNames(
        'mosuk-keyboard',
        'group/keyboard',
        styles.keyboard,
        className,
      )}
    >
      {children}
    </Component>
  );
}
