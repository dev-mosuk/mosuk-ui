import {
  POPOVER_OVERVIEW_DEFAULT_ALIGN,
  POPOVER_OVERVIEW_DEFAULT_SIDE_OFFSET,
} from '@/components/Popover/constants/Popover.constant';
import { usePopover } from '@/components/Popover/hooks/usePopover.hook';
import styles from '@/components/Popover/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type PopoverOverviewBaseUIProps = Omit<
  BaseUIPopover.Positioner.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type PopoverOverviewProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & PopoverOverviewBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof PopoverOverviewBaseUIProps
  >;

export function PopoverOverview<C = 'div'>({
  as,
  ref,
  className,
  children,
  align,
  sideOffset,
  ...rest
}: PopoverOverviewProps<C>) {
  const { keepMounted, container } = usePopover();
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIPopover.Portal
      keepMounted={keepMounted}
      container={container}
      className={classNames('mosuk-popover', 'group/popover', styles.portal)}
    >
      <BaseUIPopover.Positioner
        {...rest}
        align={align ?? POPOVER_OVERVIEW_DEFAULT_ALIGN}
        sideOffset={sideOffset ?? POPOVER_OVERVIEW_DEFAULT_SIDE_OFFSET}
        className={classNames(
          'mosuk-popover-popover',
          styles.popover,
          className,
        )}
        render={<Component ref={ref} />}
      >
        {children}
      </BaseUIPopover.Positioner>
    </BaseUIPopover.Portal>
  );
}