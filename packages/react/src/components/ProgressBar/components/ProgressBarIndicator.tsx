import styles from '@/components/ProgressBar/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ProgressBarIndicatorProps = HTMLAttributes<HTMLSpanElement>;

export function ProgressBarIndicator({
  className,
  ...rest
}: ProgressBarIndicatorProps) {
  return (
    <span
      {...rest}
      className={classNames(
        'mosuk-progress-bar-indicator',
        styles.indicator,
        className,
      )}
    />
  );
}

