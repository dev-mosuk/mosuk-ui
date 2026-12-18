import styles from '@/components/Tabs/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type TabsHeaderSeparatorProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;

export function TabsHeaderSeparator({
  className,
  ...rest
}: TabsHeaderSeparatorProps) {
  return (
    <span
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-tabs-header-separator',
        styles.separator,
        className,
      )}
    />
  );
}
