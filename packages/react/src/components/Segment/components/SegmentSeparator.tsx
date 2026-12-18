import styles from '@/components/Segment/styles/styles.module.css';
import classNames from 'classnames';
import React, { type HTMLAttributes } from 'react';

export type SegmentSeparatorProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;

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
