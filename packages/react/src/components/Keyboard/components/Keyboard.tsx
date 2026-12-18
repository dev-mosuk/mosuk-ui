import {
  KEYBOARD_DEFAULT_AS,
  KEYBOARD_DEFAULT_VARIANT,
} from '@/components/Keyboard/constants/Keyboard.constant';
import styles from '@/components/Keyboard/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';
import type { KeyboardVariant } from '@/components/Keyboard/enums/Keyboard.enums';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

export type KeyboardProps<C = 'kbd'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: KeyboardVariant | `${KeyboardVariant}`;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'children'
>;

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

