import {
  KEYBOARD_SYMBOLS_LABEL_MAP,
  KEYBOARD_SYMBOLS_MAP,
  KEYBOARD_SYMBOL_DEFAULT_AS,
} from '@/components/Keyboard/constants/Keyboard.constant';
import styles from '@/components/Keyboard/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';
import type { KeyboardSymbolName } from '@/components/Keyboard/constants/Keyboard.constant';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, Ref } from 'react';

export type KeyboardSymbolProps<C = 'abbr'> = {
  as?: C;
  ref?: Ref<any>;
  keyValue: KeyboardSymbolName;
  style?: CSSProperties;
  className?: string;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'style' | 'className' | 'children' | 'title'
>;

export function KeyboardSymbol<C = 'abbr'>({
  as,
  ref,
  keyValue,
  style,
  className,
  ...rest
}: KeyboardSymbolProps<C>) {
  const Component = (as ?? KEYBOARD_SYMBOL_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      title={KEYBOARD_SYMBOLS_LABEL_MAP[keyValue]}
      style={style}
      className={classNames(
        'mosuk-keyboard-symbol',
        styles.symbol,
        className,
      )}
    >
      {KEYBOARD_SYMBOLS_MAP[keyValue]}
    </Component>
  );
}

