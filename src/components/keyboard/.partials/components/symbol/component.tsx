import type { KeyboardSymbolProps } from '@/components/keyboard/.partials/components/symbol/component.interface';
import {
  KEYBOARD_SYMBOLS_LABEL_MAP,
  KEYBOARD_SYMBOLS_MAP,
  KEYBOARD_SYMBOL_DEFAULT_AS,
} from '@/components/keyboard/.partials/constants/component.constants';
import styles from '@/components/keyboard/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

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
