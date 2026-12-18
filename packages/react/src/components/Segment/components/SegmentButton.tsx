import { Button } from '@/components/Button';
import type { Button as ButtonType } from '@/components/Button';
import {
  SEGMENT_DEFAULT_ORIENTATION,
  SEGMENT_DEFAULT_SIZE,
} from '@/components/Segment/constants/Segment.constant';
import { useSegment } from '@/components/Segment/hooks/useSegment.hook';
import styles from '@/components/Segment/styles/styles.module.css';
import { Tabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import React from 'react';

export type SegmentButtonProps<C = 'button'> = ButtonType.Props<C> & {
  value: any;
};

export function SegmentButton<C = 'button'>({
  value,
  isDisabled,
  className,
  ...rest
}: SegmentButtonProps<C>) {
  const { size: segmentSize, orientation = SEGMENT_DEFAULT_ORIENTATION } =
    useSegment();
  const nativeButton = !rest.as || rest.as === 'button';
  const isVertical = orientation === 'vertical';
  const size = isVertical
    ? (segmentSize ?? rest.size)
    : Math.max(
        1,
        segmentSize != null
          ? segmentSize - 1
          : (rest.size ?? SEGMENT_DEFAULT_SIZE - 1),
      );

  return (
    <Tabs.Tab
      value={value}
      disabled={isDisabled}
      nativeButton={nativeButton}
      data-value={value}
      className={classNames('mosuk-segment-button', styles.button, className)}
      render={
        <Button
          {...(rest as Button.Props<C>)}
          as={(rest.as ?? 'button') as C}
          {...(size != null ? { size } : null)}
          variant={rest.variant ?? Button.ENUMS.Variant.Ghost}
          press={rest.press ?? Button.ENUMS.Press.None}
          isDisabled={isDisabled}
        />
      }
    />
  );
}
