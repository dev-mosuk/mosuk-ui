import {
  CHECKBOX_DEFAULT_ANIMATION,
  CHECKBOX_DEFAULT_VARIANT
} from '@/components/Checkbox/constants/Checkbox.constant';
import styles from '@/components/Checkbox/styles/styles.module.css';
import { Checkbox as BaseCheckbox } from '@base-ui/react';
import classNames from 'classnames';
import React, { type CSSProperties, useId } from 'react';
import type { CheckboxAnimation, CheckboxVariant } from '@/components/Checkbox/enums/Checkbox.enums';

type CheckboxOwnProps = {
  size?: number;
  variant?: CheckboxVariant | `${CheckboxVariant}`;
  animation?: CheckboxAnimation | `${CheckboxAnimation}`;
  defaultSelected?: boolean;
  isSelected?: boolean;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isInvalid?: boolean;
  style?: CSSProperties;
  onChange?: (isSelected: boolean) => void;
};

export type CheckboxProps = CheckboxOwnProps &
  Omit<
    BaseCheckbox.Root.Props,
    | 'checked'
    | 'defaultChecked'
    | 'disabled'
    | 'readOnly'
    | 'required'
    | 'indeterminate'
    | 'onCheckedChange'
    | 'onChange'
    | 'style'
    | 'size'
  >;

export function Checkbox({
  ref,
  size,
  variant = CHECKBOX_DEFAULT_VARIANT,
  animation = CHECKBOX_DEFAULT_ANIMATION,
  defaultSelected,
  isSelected,
  isIndeterminate,
  isDisabled,
  isReadOnly,
  isRequired,
  isInvalid,
  onChange,
  id,
  name,
  className,
  style,
  children,
  ...rest
}: CheckboxProps) {
  const generatedId = useId();
  const resolvedId = id ?? generatedId;

  return (
    <BaseCheckbox.Root
      {...rest}
      ref={ref}
      id={resolvedId}
      name={name ?? resolvedId}
      checked={isSelected}
      defaultChecked={defaultSelected}
      indeterminate={isIndeterminate}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      aria-invalid={isInvalid || undefined}
      data-invalid={isInvalid || undefined}
      data-variant={variant}
      data-animation={animation}
      data-size={size != null ? size : undefined}
      style={
        {
          ...(size != null ? { '--checkbox-size-prop': size } : null),
          ...style
        } as CSSProperties
      }
      onCheckedChange={(checked) => onChange?.(checked)}
      className={classNames(
        'mosuk-checkbox',
        'group/checkbox',
        styles.checkbox,
        className,
      )}
    >
      {children}
    </BaseCheckbox.Root>
  );
}
