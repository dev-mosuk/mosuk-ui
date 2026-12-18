import {
  PROGRESS_CIRCLE_DEFAULT_IS_LOADING,
  PROGRESS_CIRCLE_DEFAULT_MAX,
  PROGRESS_CIRCLE_DEFAULT_MIN,
  PROGRESS_CIRCLE_DEFAULT_STROKE,
  PROGRESS_CIRCLE_DEFAULT_VARIANT
} from '@/components/ProgressCircle/constants/ProgressCircle.constant';
import { ProgressCircleContext } from '@/components/ProgressCircle/contexts/ProgressCircle.context';
import styles from '@/components/ProgressCircle/styles/styles.module.css';
import classNames from 'classnames';
import React, { useMemo } from 'react';
import type { ProgressCircleVariant } from '@/components/ProgressCircle/enums/ProgressCircle.enums';
import type { CSSProperties, HTMLAttributes } from 'react';

function progressCirclePercent(value: number, min: number, max: number) {
  const range = max - min;
  if (range <= 0) {
    return 0;
  }

  return Math.min(100, Math.max(0, ((value - min) / range) * 100));
}

type ProgressCircleOwnProps = {
  size?: number;
  stroke?: number;
  variant?: ProgressCircleVariant | `${ProgressCircleVariant}`;
  value?: number;
  min?: number;
  max?: number;
  isLoading?: boolean;
  style?: CSSProperties;
};

export type ProgressCircleProps = ProgressCircleOwnProps &
  Omit<HTMLAttributes<HTMLDataElement>, 'value' | 'style'>;

export function ProgressCircle({
  size,
  stroke = PROGRESS_CIRCLE_DEFAULT_STROKE,
  variant = PROGRESS_CIRCLE_DEFAULT_VARIANT,
  value = PROGRESS_CIRCLE_DEFAULT_MIN,
  min = PROGRESS_CIRCLE_DEFAULT_MIN,
  max = PROGRESS_CIRCLE_DEFAULT_MAX,
  isLoading = PROGRESS_CIRCLE_DEFAULT_IS_LOADING,
  className,
  style,
  children,
  ...rest
}: ProgressCircleProps) {
  const percent = progressCirclePercent(value, min, max);
  const progressCircle = useMemo(
    () => ({ percent, isLoading }),
    [percent, isLoading],
  );

  return (
    <ProgressCircleContext.Provider value={progressCircle}>
      <data
        {...rest}
        role='progressbar'
        value={isLoading ? undefined : String(value)}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={isLoading ? undefined : value}
        data-size={size != null ? size : undefined}
        data-stroke={stroke}
        data-variant={variant}
        data-min={min}
        data-max={max}
        data-value={isLoading ? undefined : value}
        data-loading={isLoading || undefined}
        data-empty={(!isLoading && percent === 0) || undefined}
        style={
          {
            ...(size != null ? { '--progress-circle-size-prop': size } : null),
            '--progress-circle-stroke': stroke,
            ...(isLoading ? undefined : { '--progress-circle-value': percent }),
            ...style
          } as CSSProperties
        }
        className={classNames(
          'mosuk-progress-circle',
          'group/progress-circle',
          styles.progressCircle,
          className,
        )}
      >
        {children}
      </data>
    </ProgressCircleContext.Provider>
  );
}

