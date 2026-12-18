'use client';

import { TOOLTIP_OPEN_DEFAULT_DELAY } from '@/components/Tooltip/constants/Tooltip.constant';
import styles from '@/components/Tooltip/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type TooltipOpenBaseUIProps = Pick<
  BaseUITooltip.Trigger.Props,
  'delay' | 'closeDelay' | 'handle' | 'payload' | 'id'
>;

export type TooltipOpenProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & TooltipOpenBaseUIProps &
  Omit<
    PropsOf<C>,
    'as' | 'ref' | 'disabled' | 'color' | 'className' | 'style' | 'children'
  >;

export function TooltipOpen<C = 'button'>({
  as,
  ref,
  isDisabled,
  delay = TOOLTIP_OPEN_DEFAULT_DELAY,
  closeDelay,
  handle,
  id,
  className,
  children,
  ...rest
}: TooltipOpenProps<C>) {
  const Component = (as ?? 'button') as ElementType;

  return (
    <BaseUITooltip.Trigger
      {...rest}
      id={id}
      handle={handle}
      delay={delay}
      closeDelay={closeDelay}
      disabled={isDisabled}
      className={classNames('mosuk-tooltip-open', styles.trigger, className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUITooltip.Trigger>
  );
}