import {
  SWITCH_DEFAULT_VARIANT
} from '@/components/Switch/constants/Switch.constant';
import styles from '@/components/Switch/styles/styles.module.css';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import classNames from 'classnames';
import React, { type CSSProperties, useId } from 'react';
import type { SwitchVariant } from '@/components/Switch/enums/Switch.enums';

type SwitchOwnProps = {
  size?: number;
  variant?: SwitchVariant | `${SwitchVariant}`;
  defaultSelected?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isInvalid?: boolean;
  style?: CSSProperties;
  onChange?: (isSelected: boolean) => void;
};

export type SwitchProps = SwitchOwnProps &
  Omit<
    BaseSwitch.Root.Props,
    | 'checked'
    | 'defaultChecked'
    | 'disabled'
    | 'readOnly'
    | 'required'
    | 'onCheckedChange'
    | 'onChange'
    | 'style'
    | 'size'
  >;

export function Switch({
  ref,
  size,
  variant = SWITCH_DEFAULT_VARIANT,
  defaultSelected,
  isSelected,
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
}: SwitchProps) {
  const generatedId = useId();
  const resolvedId = id ?? generatedId;

  return (
    <BaseSwitch.Root
      {...rest}
      ref={ref}
      id={resolvedId}
      name={name ?? resolvedId}
      checked={isSelected}
      defaultChecked={defaultSelected}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      aria-invalid={isInvalid || undefined}
      data-invalid={isInvalid || undefined}
      data-size={size != null ? size : undefined}
      data-variant={variant}
      style={
        {
          ...(size != null ? { '--switch-size-prop': size } : null),
          ...style
        } as CSSProperties
      }
      onCheckedChange={(checked) => onChange?.(checked)}
      className={classNames(
        'mosuk-switch',
        'group/switch',
        styles.switch,
        className,
      )}
    >
      {children}
    </BaseSwitch.Root>
  );
}
