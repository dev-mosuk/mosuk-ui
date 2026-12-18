'use client';

import { MarkdownCode } from '@/components/Markdown/components/code/component';
import { MarkdownProps } from '@/components/Markdown/components/component.interface';
import { MARKDOWN_DEFAULT_IS_STREAMING } from '@/components/Markdown/constants/component.constants';
import styles from '@/components/Markdown/styles/styles.module.css';
import { createMathPlugin } from '@streamdown/math';
import classNames from 'classnames';
import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import { Streamdown } from 'streamdown';

const math = createMathPlugin({
  singleDollarTextMath: true,
});

const components = {
  code: MarkdownCode,
};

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
