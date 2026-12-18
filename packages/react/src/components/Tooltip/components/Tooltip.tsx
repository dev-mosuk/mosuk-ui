'use client';

import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import React, { type ReactNode } from 'react';

type TooltipOwnProps = {
  isOpen?: boolean;
  isDisabled?: boolean;
  handle?: BaseUITooltip.Root.Props['handle'];
  children?: ReactNode;
};

export type TooltipProps = TooltipOwnProps &
  Omit<BaseUITooltip.Root.Props, 'children' | 'open' | 'disabled' | 'handle'>;

export function Tooltip({
  isOpen,
  isDisabled,
  handle,
  children,
  ...rest
}: TooltipProps) {
  return (
    <BaseUITooltip.Root
      {...rest}
      open={isOpen}
      disabled={isDisabled}
      handle={handle}
    >
      {children}
    </BaseUITooltip.Root>
  );
}