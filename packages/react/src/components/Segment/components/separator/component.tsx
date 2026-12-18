import type { SegmentSeparatorProps } from '@/components/Segment/components/separator/component.interface';
import styles from '@/components/Segment/styles/styles.module.css';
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
