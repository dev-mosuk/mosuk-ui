'use client';

import {
  TOOLTIP_CONTENT_DEFAULT_SIDE_OFFSET,
  TOOLTIP_DEFAULT_VARIANT,
} from '@/components/Tooltip/constants/Tooltip.constant';
import type { TooltipVariant } from '@/components/Tooltip/enums/Tooltip.enums';
import styles from '@/components/Tooltip/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type TooltipContentPositionerProps = Omit<
  BaseUITooltip.Positioner.Props,
  'className' | 'style' | 'render' | 'children' | 'ref'
>;

type TooltipContentPortalProps = Pick<
  BaseUITooltip.Portal.Props,
  'container' | 'keepMounted'
>;

export type TooltipContentProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: TooltipVariant | `${TooltipVariant}`;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & TooltipContentPortalProps &
  TooltipContentPositionerProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof TooltipContentPositionerProps
    | keyof TooltipContentPortalProps
  >;

export function TooltipContent<C = 'div'>({
  as,
  ref,
  variant = TOOLTIP_DEFAULT_VARIANT,
  sideOffset = TOOLTIP_CONTENT_DEFAULT_SIDE_OFFSET,
  container,
  keepMounted,
  className,
  style,
  children,
  ...positioner
}: TooltipContentProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUITooltip.Portal container={container} keepMounted={keepMounted}>
      <BaseUITooltip.Positioner
        {...positioner}
        sideOffset={sideOffset}
        className={classNames(
          'mosuk-tooltip-positioner',
          'group/tooltip',
          styles.positioner,
        )}
      >
        <BaseUITooltip.Popup
          data-variant={variant}
          className={classNames(
            'mosuk-tooltip-content',
            styles.content,
            className,
          )}
          style={style}
          render={<Component ref={ref} />}
        >
          {children}
        </BaseUITooltip.Popup>
      </BaseUITooltip.Positioner>
    </BaseUITooltip.Portal>
  );
}