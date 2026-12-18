import { ButtonGroupSeparator } from '@/components/ButtonGroup/components/ButtonGroupSeparator';
import {
  BUTTON_GROUP_DEFAULT_IS_DETACHED,
  BUTTON_GROUP_DEFAULT_ORIENTATION,
} from '@/components/ButtonGroup/constants/ButtonGroup.constant';
import type { ButtonGroupOrientation } from '@/components/ButtonGroup/enums/ButtonGroup.enums';
import type { Button } from '@/components/Button';
import styles from '@/components/ButtonGroup/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';

export type ButtonGroupProps = {
  size?: Button.Props['size'];
  variant?: Button.Props['variant'];
  isDetached?: boolean;
  orientation?: ButtonGroupOrientation | `${ButtonGroupOrientation}`;
  isDisabled?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>;

type InheritProps = {
  size?: ButtonGroupProps['size'];
  variant?: ButtonGroupProps['variant'];
  isDisabled?: boolean;
};

export function ButtonGroup({
  variant,
  size,
  isDisabled,
  isDetached = BUTTON_GROUP_DEFAULT_IS_DETACHED,
  orientation = BUTTON_GROUP_DEFAULT_ORIENTATION,
  className,
  style,
  children,
  ...rest
}: ButtonGroupProps) {
  const wrappedChildren = Children.map(children, (child) => {
    if (!isValidElement(child) || child.type === ButtonGroupSeparator) {
      return child;
    }

    const props = child.props as InheritProps;

    return cloneElement(child as ReactElement<InheritProps>, {
      ...(size != null && props.size == null ? { size } : null),
      ...(props.variant == null ? { variant } : null),
      ...(props.isDisabled == null ? { isDisabled } : null),
    });
  });

  return (
    <div
      {...rest}
      role='group'
      data-orientation={orientation}
      data-variant={variant || undefined}
      data-size={size != null ? size : undefined}
      data-detached={isDetached || undefined}
      style={
        {
          ...(size != null ? { '--button-group-size-prop': size } : null),
          ...style,
        } as CSSProperties
      }
      className={classNames(
        'mosuk-button-group',
        'group/button-group',
        styles.buttonGroup,
        className,
      )}
    >
      {wrappedChildren}
    </div>
  );
}