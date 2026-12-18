'use client';

import type { CodeProps } from '@/components/Code/components/component.interface';
import {
  CODE_DEFAULT_IS_INLINE_LINE_NUMBERS,
  CODE_DEFAULT_IS_INLINE_STYLES,
  CODE_DEFAULT_IS_LINE_NUMBERS,
  CODE_DEFAULT_IS_WRAP_LINES,
  CODE_DEFAULT_IS_WRAP_LONG_LINES,
} from '@/components/Code/constants/component.constants';
import { useCodeTheme } from '@/components/Code/hooks/hook';
import styles from '@/components/Code/styles/styles.module.css';
import {
  syntaxDark,
  syntaxLight,
} from '@/components/Code/styles/syntax';
import { Theme } from '@/providers/Theme/provider.enums';
import classNames from 'classnames';
import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

export function Code({
  code,
  syntax,
  isLineNumbers = CODE_DEFAULT_IS_LINE_NUMBERS,
  isInlineLineNumbers = CODE_DEFAULT_IS_INLINE_LINE_NUMBERS,
  isInlineStyles = CODE_DEFAULT_IS_INLINE_STYLES,
  isWrapLines = CODE_DEFAULT_IS_WRAP_LINES,
  isWrapLongLines = CODE_DEFAULT_IS_WRAP_LONG_LINES,
  className,
  style,
  ...rest
}: CodeProps) {
  const theme = useCodeTheme();
  const syntaxStyle =
    syntax ?? (theme === Theme.Dark ? syntaxDark : syntaxLight);

  return (
    <SyntaxHighlighter
      {...rest}
      style={syntaxStyle}
      showLineNumbers={isLineNumbers}
      showInlineLineNumbers={isInlineLineNumbers}
      useInlineStyles={isInlineStyles}
      wrapLines={isWrapLines}
      wrapLongLines={isWrapLongLines}
      customStyle={{ ...style }}
      className={classNames(
        'mosuk-code',
        'group/code',
        styles.code,
        className,
      )}
    >
      {code}
    </SyntaxHighlighter>
  );
}