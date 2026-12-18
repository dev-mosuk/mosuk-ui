import { ProgressBarIndicatorProps } from '@/components/ProgressBar/components/indicator/component.interface';
import styles from '@/components/ProgressBar/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
