'use client';

import {
  CODE_DEFAULT_IS_INLINE_LINE_NUMBERS,
  CODE_DEFAULT_IS_INLINE_STYLES,
  CODE_DEFAULT_IS_LINE_NUMBERS,
  CODE_DEFAULT_IS_WRAP_LINES,
  CODE_DEFAULT_IS_WRAP_LONG_LINES,
} from '@/components/Code/constants/Code.constant';
import { useCodeTheme } from '@/components/Code/hooks/useCode.hook';
import styles from '@/components/Code/styles/styles.module.css';
import {
  syntaxDark,
  syntaxLight,
} from '@/components/Code/styles/syntax';
import { Theme } from '@/providers/Theme/provider.enums';
import classNames from 'classnames';
import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import type { CSSProperties } from 'react';
import type { SyntaxHighlighterProps } from 'react-syntax-highlighter';

type CodeOwnProps = {
  code: string;
  syntax?: SyntaxHighlighterProps['style'];
  isLineNumbers?: boolean;
  isInlineLineNumbers?: boolean;
  isInlineStyles?: boolean;
  isWrapLines?: boolean;
  isWrapLongLines?: boolean;
  style?: CSSProperties;
};

export type CodeProps = CodeOwnProps &
  Omit<
    SyntaxHighlighterProps,
    | 'children'
    | 'style'
    | 'customStyle'
    | 'showLineNumbers'
    | 'showInlineLineNumbers'
    | 'useInlineStyles'
    | 'wrapLines'
    | 'wrapLongLines'
    | 'lineNumberStyle'
    | 'lineNumberContainerStyle'
  >;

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

