import {
  PROGRESS_BAR_DEFAULT_IS_LOADING,
  PROGRESS_BAR_DEFAULT_MAX,
  PROGRESS_BAR_DEFAULT_MIN,
  PROGRESS_BAR_DEFAULT_VARIANT
} from '@/components/ProgressBar/constants/ProgressBar.constant';
import styles from '@/components/ProgressBar/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ProgressBarVariant } from '@/components/ProgressBar/enums/ProgressBar.enums';
import type { CSSProperties, HTMLAttributes } from 'react';

function progressBarPercent(value: number, min: number, max: number) {
  const range = max - min;
  if (range <= 0) {
    return 0;
  }

  return Math.min(100, Math.max(0, ((value - min) / range) * 100));
}

type ProgressBarOwnProps = {
  size?: number;
  variant?: ProgressBarVariant | `${ProgressBarVariant}`;
  value?: number;
  min?: number;
  max?: number;
  isLoading?: boolean;
  style?: CSSProperties;
};

export type ProgressBarProps = ProgressBarOwnProps &
  Omit<HTMLAttributes<HTMLDataElement>, 'value' | 'style'>;

export function ProgressBar({
  size,
  variant = PROGRESS_BAR_DEFAULT_VARIANT,
  value = PROGRESS_BAR_DEFAULT_MIN,
  min = PROGRESS_BAR_DEFAULT_MIN,
  max = PROGRESS_BAR_DEFAULT_MAX,
  isLoading = PROGRESS_BAR_DEFAULT_IS_LOADING,
  className,
  style,
  children,
  ...rest
}: ProgressBarProps) {
  const percent = progressBarPercent(value, min, max);

  return (
    <data
      {...rest}
      role='progressbar'
      value={isLoading ? undefined : String(value)}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={isLoading ? undefined : value}
      data-size={size != null ? size : undefined}
      data-variant={variant}
      data-min={min}
      data-max={max}
      data-value={isLoading ? undefined : value}
      data-loading={isLoading || undefined}
      style={
        {
          ...(size != null ? { '--progress-bar-size-prop': size } : null),
          ...(isLoading
            ? undefined
            : { '--progress-bar-value': `${percent}%` }),
          ...style
        } as CSSProperties
      }
      className={classNames(
        'mosuk-progress-bar',
        'group/progress-bar',
        styles.progressBar,
        className,
      )}
    >
      {children}
    </data>
  );
}

