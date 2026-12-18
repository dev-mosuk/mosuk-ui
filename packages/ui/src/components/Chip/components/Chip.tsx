import {
  CHIP_DEFAULT_ANIMATION,
  CHIP_DEFAULT_AS,
  CHIP_DEFAULT_COLOR,
  CHIP_DEFAULT_FORMAT,
  CHIP_DEFAULT_IS_ACTIVE,
  CHIP_DEFAULT_IS_DISABLED,
  CHIP_DEFAULT_IS_LOADING,
  CHIP_DEFAULT_TYPE,
  CHIP_DEFAULT_VARIANT,
} from '@/components/Chip/constants/Chip.constant';
import type {
  ChipAnimation,
  ChipColor,
  ChipFormat,
  ChipVariant,
} from '@/components/Chip/enums/Chip.enums';
import styles from '@/components/Chip/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

type ChipOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  size?: number;
  format?: ChipFormat | `${ChipFormat}`;
  variant?: ChipVariant | `${ChipVariant}`;
  color?: ChipColor | `${ChipColor}`;
  animation?: ChipAnimation | `${ChipAnimation}`;
  type?: 'button' | 'submit' | 'reset';
  isDisabled?: boolean;
  isLoading?: boolean;
  isActive?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type ChipProps<C = 'span'> = ChipOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'disabled'
    | 'type'
    | 'color'
    | 'children'
  >;

export function Chip<C = 'span'>({
  as,
  size,
  format = CHIP_DEFAULT_FORMAT,
  variant = CHIP_DEFAULT_VARIANT,
  color = CHIP_DEFAULT_COLOR,
  animation = CHIP_DEFAULT_ANIMATION,
  type = CHIP_DEFAULT_TYPE,
  isDisabled = CHIP_DEFAULT_IS_DISABLED,
  isLoading = CHIP_DEFAULT_IS_LOADING,
  isActive = CHIP_DEFAULT_IS_ACTIVE,
  className,
  style,
  children,
  ...rest
}: ChipProps<C>) {
  const { 'data-active': dataActiveAttr, ...domRest } = rest as typeof rest & {
    'data-active'?: string | boolean;
  };

  const Component = (as ?? CHIP_DEFAULT_AS) as ElementType;
  const locked = Boolean(isDisabled || isLoading);
  const isNativeButton = (as ?? CHIP_DEFAULT_AS) === 'button';
  const hasDataActive =
    isActive || (dataActiveAttr !== undefined && dataActiveAttr !== false);

  return (
    <Component
      {...domRest}
      type={isNativeButton ? (type as string | undefined) : undefined}
      disabled={isNativeButton ? locked : undefined}
      aria-disabled={!isNativeButton && locked ? true : undefined}
      data-variant={variant}
      data-color={color}
      data-size={size != null ? size : undefined}
      data-format={format}
      data-disabled={isDisabled || undefined}
      data-loading={isLoading || undefined}
      data-active={hasDataActive ? true : undefined}
      data-animation={animation}
      style={
        {
          ...(size != null ? { '--chip-size-prop': size } : null),
          ...style,
        } as CSSProperties
      }
      className={classNames('mosuk-chip', 'group/chip', styles.chip, className)}
    >
      {children}
    </Component>
  );
}