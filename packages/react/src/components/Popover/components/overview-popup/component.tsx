import { PopoverOverviewPopupProps } from '@/components/Popover/components/overview-popup/component.interface';
import { POPOVER_DEFAULT_VARIANT } from '@/components/Popover/constants/component.constants';
import styles from '@/components/Popover/styles/styles.module.css';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function PopoverOverviewPopup<C = 'div'>({
  as,
  ref,
  variant = POPOVER_DEFAULT_VARIANT,
  className,
  children,
  ...rest
}: PopoverOverviewPopupProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIPopover.Popup
      {...rest}
      data-variant={variant}
      className={classNames('mosuk-popover-content', styles.content, className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIPopover.Popup>
  );
}
