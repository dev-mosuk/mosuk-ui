'use client';

import { MarkdownCode } from '@/components/Markdown/components/MarkdownCode';
import { MARKDOWN_DEFAULT_IS_STREAMING } from '@/components/Markdown/constants/Markdown.constant';
import styles from '@/components/Markdown/styles/styles.module.css';
import { createMathPlugin } from '@streamdown/math';
import classNames from 'classnames';
import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import { Streamdown } from 'streamdown';
import type { HTMLAttributes } from 'react';

const math = createMathPlugin({
  singleDollarTextMath: true,
});

const components = {
  code: MarkdownCode,
};

export interface MarkdownProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children: string;
  isStreaming?: boolean;
}

export function Markdown({
  children,
  isStreaming = MARKDOWN_DEFAULT_IS_STREAMING,
  className,
  ...rest
}: MarkdownProps) {
  const plugins = useMemo(() => ({ math }), []);

  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-markdown',
        'group/markdown',
        styles.markdown,
        className,
      )}
    >
      <Streamdown
        mode={isStreaming ? 'streaming' : 'static'}
        isAnimating={isStreaming}
        parseIncompleteMarkdown
        animated={false}
        caret={isStreaming ? 'circle' : undefined}
        linkSafety={{ enabled: false }}
        plugins={plugins}
        components={components}
      >
        {children}
      </Streamdown>
    </div>
  );
}

