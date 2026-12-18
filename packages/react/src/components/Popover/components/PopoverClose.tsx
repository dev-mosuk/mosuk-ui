import type { PropsOf } from '@/types/props-of';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

export type PopoverCloseProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'disabled' | 'color' | 'className' | 'style' | 'children'
>;

export function PopoverClose<C = 'button'>({
  as,
  ref,
  isDisabled,
  className,
  children,
  ...rest
}: PopoverCloseProps<C>) {
  const Component = (as ?? 'button') as ElementType;
  const nativeButton = as == null || as === 'button' || typeof as !== 'string';

  return (
    <BaseUIPopover.Close
      {...rest}
      disabled={isDisabled}
      nativeButton={nativeButton}
      className={classNames('mosuk-popover-close', className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIPopover.Close>
  );
}