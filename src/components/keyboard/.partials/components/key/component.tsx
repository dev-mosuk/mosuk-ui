import type { KeyboardKeyProps } from '@/components/keyboard/.partials/components/key/component.interface';
import { KEYBOARD_KEY_DEFAULT_AS } from '@/components/keyboard/.partials/constants/component.constants';
import styles from '@/components/keyboard/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function KeyboardKey<C = 'span'>({
  as,
  ref,
  style,
  className,
  children,
  ...rest
}: KeyboardKeyProps<C>) {
  const Component = (as ?? KEYBOARD_KEY_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      style={style}
      className={classNames(
        'mosuk-keyboard-key',
        styles.key,
        className,
      )}
    >
      {children}
    </Component>
  );
}
