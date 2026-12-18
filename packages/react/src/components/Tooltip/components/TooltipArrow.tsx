'use client';

import styles from '@/components/Tooltip/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type TooltipArrowBaseUIProps = Omit<
  BaseUITooltip.Arrow.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type TooltipArrowProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & TooltipArrowBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'children'
    | keyof TooltipArrowBaseUIProps
  >;

export function TooltipArrow<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: TooltipArrowProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUITooltip.Arrow
      {...rest}
      className={classNames('mosuk-tooltip-arrow', styles.arrow, className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUITooltip.Arrow>
  );
}