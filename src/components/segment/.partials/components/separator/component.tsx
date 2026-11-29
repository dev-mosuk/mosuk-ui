import type { SegmentSeparatorProps } from '@/components/segment/.partials/components/separator/component.interface';
import styles from '@/components/segment/.partials/styles/component.module.css';
import classNames from 'classnames';
import React from 'react';

export function SegmentSeparator({
  className,
  ...rest
}: SegmentSeparatorProps) {
  return (
    <span
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-segment-separator',
        styles.separator,
        className,
      )}
    />
  );
}
