import type { TabsHeaderSeparatorProps } from '@/components/Tabs/components/header-separator/component.interface';
import styles from '@/components/Tabs/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
