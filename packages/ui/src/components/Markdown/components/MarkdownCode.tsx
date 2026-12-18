'use client';

import { Code } from '@/components/Code';
import {
  MARKDOWN_CODE_IS_LINE_NUMBERS,
  MARKDOWN_CODE_IS_WRAP_LONG_LINES,
  MARKDOWN_COPIED_LABEL,
  MARKDOWN_COPY_LABEL,
} from '@/components/Markdown/constants/Markdown.constant';
import styles from '@/components/Markdown/styles/styles.module.css';
import classNames from 'classnames';
import { Check, Copy } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

const COPIED_TIMEOUT = 1500;

export type MarkdownCodeProps = ComponentPropsWithoutRef<'code'> & {
  node?: unknown;
  'data-block'?: string;
};

export function MarkdownCode({
  className,
  children,
  node: _node,
  ...rest
}: MarkdownCodeProps) {
  const isBlock = Object.prototype.hasOwnProperty.call(rest, 'data-block');
  const { 'data-block': _block, ...dom } = rest;
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return;
    }

    const timer = window.setTimeout(() => setIsCopied(false), COPIED_TIMEOUT);

    return () => window.clearTimeout(timer);
  }, [isCopied]);

  if (!isBlock) {
    return (
      <code {...dom} className={classNames(styles.inline, className)}>
        {children}
      </code>
    );
  }

  const language = className?.match(/language-([^\s]+)/)?.[1] ?? '';
  const code = String(children).replace(/\n$/, '');
  const label = isCopied ? MARKDOWN_COPIED_LABEL : MARKDOWN_COPY_LABEL;

  return (
    <div className={styles.block}>
      <div className={styles.header}>
        {language ? (
          <span className={styles.language}>{language}</span>
        ) : (
          <span />
        )}
        <button
          type='button'
          aria-label={label}
          onClick={() => {
            void navigator.clipboard?.writeText(code).then(() => {
              setIsCopied(true);
            });
          }}
        >
          {isCopied ? (
            <Check className='size-3.5' strokeWidth={1.75} aria-hidden />
          ) : (
            <Copy className='size-3.5' strokeWidth={1.75} aria-hidden />
          )}
          {label}
        </button>
      </div>
      <Code
        code={code}
        language={language || 'text'}
        isLineNumbers={MARKDOWN_CODE_IS_LINE_NUMBERS}
        isWrapLongLines={MARKDOWN_CODE_IS_WRAP_LONG_LINES}
      />
    </div>
  );
}

