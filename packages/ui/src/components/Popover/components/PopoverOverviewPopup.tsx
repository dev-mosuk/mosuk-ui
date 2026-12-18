import { POPOVER_DEFAULT_VARIANT } from '@/components/Popover/constants/Popover.constant';
import type { PopoverVariant } from '@/components/Popover/enums/Popover.enums';
import styles from '@/components/Popover/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type PopoverOverviewPopupBaseUIProps = Omit<
  BaseUIPopover.Popup.Props,
  'render' | 'color' | 'className' | 'style' | 'children' | 'ref'
>;

export type PopoverOverviewPopupProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: PopoverVariant | `${PopoverVariant}`;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & PopoverOverviewPopupBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof PopoverOverviewPopupBaseUIProps
  >;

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