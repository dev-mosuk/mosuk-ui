import { KEYBOARD_KEY_DEFAULT_AS } from '@/components/Keyboard/constants/Keyboard.constant';
import styles from '@/components/Keyboard/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

export type KeyboardKeyProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'children'
>;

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

