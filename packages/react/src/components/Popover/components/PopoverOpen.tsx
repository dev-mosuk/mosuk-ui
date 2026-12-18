import styles from '@/components/Popover/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type PopoverOpenBaseUIProps = Pick<
  BaseUIPopover.Trigger.Props,
  'openOnHover' | 'delay' | 'closeDelay' | 'handle' | 'payload' | 'id'
>;

export type PopoverOpenProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & PopoverOpenBaseUIProps &
  Omit<
    PropsOf<C>,
    'as' | 'ref' | 'disabled' | 'color' | 'className' | 'style' | 'children'
  >;

export function PopoverOpen<C = 'button'>({
  as,
  ref,
  isDisabled,
  className,
  children,
  ...rest
}: PopoverOpenProps<C>) {
  const Component = (as ?? 'button') as ElementType;
  const nativeButton = as == null || as === 'button' || typeof as !== 'string';

  return (
    <BaseUIPopover.Trigger
      {...rest}
      disabled={isDisabled}
      nativeButton={nativeButton}
      className={classNames('mosuk-popover-open', styles.trigger, className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIPopover.Trigger>
  );
}