import { Button } from '@/components/button';
import { SegmentButtonProps } from '@/components/segment/.partials/components/button/component.interface';
import { useSegment } from '@/components/segment/.partials/hooks/hook';
import styles from '@/components/segment/.partials/styles/styles.module.css';
import { Tabs } from '@base-ui/react/tabs';
import classNames from 'classnames';
import React from 'react';

export function SegmentButton<C = 'button'>({
  value,
  isDisabled,
  className,
  ...rest
}: SegmentButtonProps<C>) {
  const { size: segmentSize } = useSegment();
  const nativeButton = !rest.as || rest.as === 'button';
  const size = segmentSize ?? rest.size;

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
